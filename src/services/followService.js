import Parse from "parse";

export async function followUser(username) {
  return Parse.Cloud.run("followUser", { username });
}

export async function getFollowing() {
  return Parse.Cloud.run("getFollowing");
}

export async function getFollowingLists() {
  return Parse.Cloud.run("getFollowingLists");
}
