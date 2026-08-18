export const success = {
  // profile
  UPDATE_PROFILE: "Profile updated successfully",
  UPDATE_PROFILE_PICTURE: "Profile image updated successfully",
  UPDATE_BACKGROUND_PICTURE: "Background image updated successfully",

  // reply
  REPLY_CREATED: "Reply created successfully",

  // user
  SIGN_UP: "User has been created",
  GET_USER: "Getting user successfully",

  //post
  POST_CREATED: "Post has been created successfully",
  POST_DELETED: "Post has been deleted successfully",
  POST_GET: "Getting all the posts successfully",
  POST_GET_BY_ID: "Getting the post successfully",
  POST_UPDATED: "Post has been updated successfully",

  //product
  PRODUCT_CREATED: "Product has been created successfully",
  PRODUCT_DELETED: "Product has been deleted successfully",
  PRODUCT_GET: "Getting all the products successfully",
  PRODUCT_GET_BY_ID: "Getting the product successfully",
  PRODUCT_UPDATED: "Product has been updated successfully",

  //rooms
  ROOM_UPDATED: "Room has been updated successfully",
  ROOM_CREATE: "Room has been created successfully",

  // comment
  COMMENT_CREATED: "Comment has been created successfully",
  COMMENT_EDITED: "Comment has been edited successfully",
  COMMENT_GET_ALL: "Getting all the comments successfully",
  COMMENT_DELETED: "Comment has been deleted successfully",

  // code
  CODE_VERIFIED: "Code has been verified",
  CODE_SENT: "Code has been sent successfully",

  // database
  DATABASE_CONNECTION: "Successfully connected to the database",

  // transaction
  TRANSACTION_CREATED: "Transaction created",
  TRANSACTION_UPDATED: "Transaction updated",
  TRANSACTION_DELETED: "Transaction deleted",
};
export const error = {
  // profile
  UPDATE_PROFILE: "Error occurred while updating profile",
  UPDATE_PROFILE_PICTURE: "Error occurred while updating profile picture",
  UPDATE_BACKGROUND_PICTURE: "Error occurred while updating background image",

  // reply
  REPLY_CREATED: "Reply not created",

  // user
  USER_NOT_FOUND: "User not found",
  GETTING_USER: "Error occurred while getting user",
  EMAIL_EXISTS: "Email already exists",
  GET_USER: "Error occurred while getting user",

  // code
  CODE_VERIFIED: "Code couldn't be verified",
  CODE_VERIFIED_ERROR: "Error occurred while verifying code",
  CODE_SENT: "Error occurred while sending code verification",

  // token
  REQUIRE_TOKEN: "A token is required for authentication",
  INVALID_TOKEN: "Invalid token",

  // database
  DATABASE_CONNECTION: "Could not connect to the database",

  //post
  POST_CREATED: "Error occurred while creating post",
  POST_GET: "Error occuured while getting posts",
  POST_GET_BY_ID: "Error occuured while getting post",
  POST_DELETED: "Error occuured while deleting a post",
  POST_UPDATED: "Error occuured while updating a post",

  // product
  PRODUCT_NOT_FOUND: "Product not found",

  //rooms
  ROOM_UPDATED: "Error occuured while updating a post",
  ROOM_CREATE: "Error occuured while creating a post",
  // comment
  COMMENT_CREATED: "Error occurred while creating a comment",
  COMMENT_DELETED: "Error occurred while deleting a comment",
  COMMENT_EDITED: "Error occurred while editing a comment",
  COMMENT_GET_ALL: "Error occuured while getting comments",

  // server
  INTERNAL_SERVER_ERROR: "Internal Server error",

  // transaction
  TRANSACTION_NOT_FOUND: "Transaction not found",
};
