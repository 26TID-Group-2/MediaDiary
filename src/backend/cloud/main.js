Parse.Cloud.define("followUser", async (request) => {
  const currentUser = request.user;
  const { username } = request.params;

  if (!currentUser) {
    throw new Error("You must be logged in");
  }

  if (typeof username !== "string" || !username) {
    throw new Error("A userame is required");
  }

  // Find the user to follow.
  const userQuery = new Parse.Query(Parse.User);
  userQuery.equalTo("username", username);

  const targetUser = await userQuery.first({
    useMasterKey: true,
  });

  if (!targetUser) {
    throw new Error("User not found");
  }

  if (currentUser.id === username) {
    throw new Error("You cannot follow yourself");
  }

  // Check whether the relationship already exists.
  const query = new Parse.Query("Follows");
  query.equalTo("follower", currentUser);
  query.equalTo("following", targetUser);

  // query.first() is a built-in Parse method that returns the first
  // object in the database that matches your query conditions.
  const existing = await query.first({
    useMasterKey: true,
  });

  if (existing) {
    return { following: true };
  }

  // Create the relationship.
  const follow = new Parse.Object("Follows");

  follow.set("follower", currentUser);
  follow.set("following", targetUser);

  await follow.save(null, {
    useMasterKey: true,
  });

  return { following: true };
});

Parse.Cloud.define("getFollowing", async (request) => {
  const currentUser = request.user;

  if (!currentUser) {
    throw new Error("You must be logged in");
  }

  const query = new Parse.Query("Follows");
  query.equalTo("follower", currentUser);
  query.include("following");

  const follows = await query.find({
    useMasterKey: true,
  });

  return follows.map((follow) => {
    const user = follow.get("following");

    return {
      id: user.id,
      username: user.get("username"),
    };
  });
});

Parse.Cloud.define("getFollowingLists", async (request) => {
  const currentUser = request.user;

  if (!currentUser) {
    throw new Error("You must be logged in");
  }

  // Find the people the current user follows.
  const followQuery = new Parse.Query("Follows");
  followQuery.equalTo("follower", currentUser);

  const follows = await followQuery.find({
    useMasterKey: true,
  });

  // Extract the users from the relationships.
  const following = follows.map((follow) => follow.get("following"));

  // Find lists owned by those users.
  const listQuery = new Parse.Query("List");
  listQuery.containedIn("owner", following);
  listQuery.include("owner");

  const lists = await listQuery.find({
    useMasterKey: true,
  });

  return lists.map((list) => ({
    id: list.id,
    name: list.get("name"),
    mediaType: list.get("mediaType"),
    owner: {
      id: list.get("owner").id,
      username: list.get("owner").get("username"),
    },
  }));
});
