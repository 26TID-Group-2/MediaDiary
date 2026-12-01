Parse.Cloud.define("followUser", async (request) => {
  const currentUser = request.user;
  const { userId } = request.params;

  if (!currentUser) {
    throw new Error("You must be logged in");
  }

  if (typeof userId !== "string" || !userId) {
    throw new Error("A user ID is required");
  }

  if (currentUser.id === userId) {
    throw new Error("You cannot follow yourself");
  }

  // Find the user to follow.
  const userQuery = new Parse.Query(Parse.User);
  const targetUser = await userQuery.get(userId, {
    useMasterKey: true, // useMasterKey: true lets server code read and write past ACLs and class-level permissions.
  });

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
