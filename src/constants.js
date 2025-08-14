const USERS_TYPE = {
  SELLER: "Seller",
  ADMIN: "Admin",
  CUSTOMER: "Customer",
};

const ERROR_MESSAGES = {
  ERROR_IN_ADDING_PRODUCTS: "Error in adding Product",
  ERROR_IN_SIGN_UP: "Error in SignUp",
  ERROR_IN_LOGIN: "Error in Login",
  INVALID_EMAIL_PASSWORD: "Invalid Email/Password!!",
  UNEXPECTED_ERROR_ERROR: "An unexpected error occurred",
  UNEXPECTED_ERROR_IN_VALIDATION: "Unexpected error in Validation",
  ERROR_IN_UPDATING_PRODUCTS: "Error in Updating Product",
  ERROR_IN_DELETING_PRODUCTS: "Error in Deleting Product",
  PRODUCT_NOT_FOUND: "Products not found",
  ERROR_IN_GETTING_PRODUCTS_BY_USERID: "Error in Getting Product By USERID",
  CANNOT_UPDATE_OTHER_SELLER_PRODUCTS: "Cannot update other sellers products",
  YOU_ARE_NOT_AUTHORIZED_FOR_THE_SERVICE:
    "You are not Authorized for this Service",
  DELETED_FROM_THE_DB_SUCCESSFULLY: "Deleted From the DB Successfully!!",
  CANNOT_DELETE_OTHER_SELLER_PRODUCTS:
    "Unauthorized: Cannot delete other sellers' products",
  INVALID_ROLE: "Invalid Role",
  DB_NOT_CONNECTED: "DB Not Connected",
  AUTH_TOKEN_IS_REQUIRED: "authorization is required",
  LOGIN_FIRST: "Please login First",
};

const SUCCESS_MESSAGES = {
  LOGIN_SUCCESSFULLY: "Login Successfull",
};

const REDIS_EXPIRY_TIMES = {
  FIVE_MINUTES: "300",
  TEN_MINUTES: "600",
  HALF_HOUR: "1800",
  ONE_HOUR: "3600",
  HALF_DAY: "43200",
  ONE_DAY: "86400",
};

module.exports = {
  USERS_TYPE,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  REDIS_EXPIRY_TIMES,
};
