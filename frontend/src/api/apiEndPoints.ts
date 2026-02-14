// API END Points
import * as constants from '../utils/constants';
/**---------------Authentication------------------------------ */
export const LOGIN = 'admin/login' + ` ${constants.POST_RAW}`;
export const LOGOUT = 'admin/logout' + ` ${constants.POST_RAW}`;
export const AUTH = {
  FORGOT_PASSWORD: 'admin/password/forgot' + ` ${constants.POST_RAW}`,
  VERIFY_OTP: 'admin/verify/otp' + ` ${constants.POST_URL_ENCODED}`,
  RESET_PASSWORD: 'admin/password/reset' + ` ${constants.POST_URL_ENCODED}`,
  CHANGE_PASSWORD: 'admin/password/change' + ` ${constants.PATCH}`,
  myProfile: 'auth/me' + ` ${constants.GET}`,
  changePassword: 'auth/change-password' + ` ${constants.POST_RAW}`,
};

export const CATEGORIES = {
  LIST_CATEGORIES: 'admin/category-list' + ` ${constants.GET_URL_PARAMS}`,
  ACTIVE_DEACTIVE: 'admin/category-status' + ` ${constants.PATCH_ID}`,
  DELETE_CATEGORY: 'admin/category-delete' + ` ${constants.DELETE_ID_PARAMS}`,
  ADD_CATEGORY: 'admin/category' + ` ${constants.POST_FORM}`,
  UPDATE_CATEGORY: 'admin/category-update' + ` ${constants.MULTI_PART_ID_PATCH}`,
  GET_CATEGORY: 'admin/category' + ` ${constants.GET_ID_PARAMS}`,
};

export const PRODUCT_CATEGORIES = {
  LIST_PRODUCT_CATEGORIES: 'admin/product-category-list' + ` ${constants.GET_URL_PARAMS}`,
  ADD_PRODUCT_CATEGORY: 'admin/product-category' + ` ${constants.POST_RAW}`,
  UPDATE_PRODUCT_CATEGORY: 'admin/product-category-update' + ` ${constants.PATCH_ID}`,
  DELETE_PRODUCT_CATEGORY: 'admin/product-category-delete' + ` ${constants.DELETE_ID_PARAMS}`,
  ACTIVE_DEACTIVE: 'admin/product-category-status' + ` ${constants.PATCH_ID}`,
};

export const PRODUCTS = {
  LIST_PRODUCTS: 'admin/product-list' + ` ${constants.GET_URL_PARAMS}`,
  GET_PRODUCT: 'admin/product' + ` ${constants.GET_ID_PARAMS}`,
  DELETE_PRODUCT: 'admin/product-delete' + ` ${constants.DELETE_ID_PARAMS}`,
  ACTIVE_DEACTIVE: 'admin/product-status' + ` ${constants.PATCH_ID}`,
  ADD_PRODUCT: 'admin/product' + ` ${constants.POST_FORM}`,
  UPDATE_PRODUCT: 'admin/product-update' + ` ${constants.MULTI_PART_ID_PATCH}`,
};

export const QUESTIONS = {
  LIST_QUESTIONS: 'admin/question-list' + ` ${constants.GET_URL_PARAMS}`,
  ADD_QUESTION: 'admin/question' + ` ${constants.POST_RAW}`,
  UPDATE_QUESTION: 'admin/question-update' + ` ${constants.PATCH_ID}`,
  DELETE_QUESTION: 'admin/question-delete' + ` ${constants.DELETE_ID_PARAMS}`,
  ACTIVE_DEACTIVE: 'admin/question-status' + ` ${constants.PATCH_ID}`,
};

export const RESOURCES = {
  LIST_RESOURCES: 'admin/resource-list' + ` ${constants.GET_URL_PARAMS}`,
  ADD_RESOURCE: 'admin/resource' + ` ${constants.POST_FORM}`,
  UPDATE_RESOURCE: 'admin/resource-update' + ` ${constants.MULTI_PART_ID_PATCH}`,
  DELETE_RESOURCE: 'admin/resource-delete' + ` ${constants.DELETE_ID_PARAMS}`,
  ACTIVE_DEACTIVE: 'admin/resource-status' + ` ${constants.PATCH_ID}`,
};

export const CONTACT_US = {
  LIST_CONTACT_US: 'admin/list-contact-us' + ` ${constants.GET_URL_PARAMS}`,
  UPDATE_STATUS: 'admin/update-contact-us-status' + ` ${constants.PATCH_ID}`,
};

export const CMS = {
  GET_APP_SETTINGS: 'admin/appSettings/list' + ' ' + constants.GET_URL_PARAMS,
  ADD_APP_SETTINGS: 'admin/appSettings' + ' ' + constants.PATCH_URL_ENCODED,
  GET_ABOUT_US: 'admin/about-us' + ` ${constants.GET_URL_PARAMS}`,
  POST_ABOUT_US: 'admin/about-us' + ` ${constants.POST_RAW}`,
  GET_TERMS_CONDITIONS: 'admin/terms-conditions' + ` ${constants.GET_URL_PARAMS}`,
  POST_TERMS_CONDITIONS: 'admin/terms-conditions' + ` ${constants.POST_RAW}`,
  GET_PRIVACY_POLICY: 'admin/privacy-policy' + ` ${constants.GET_URL_PARAMS}`,
  POST_PRIVACY_POLICY: 'admin/privacy-policy' + ` ${constants.POST_RAW}`,
};

export const BIRTHING_PERSON = {
  LIST: 'admin/birthing-person-list' + ` ${constants.GET_URL_PARAMS}`,
  UPDATE_STATUS: 'admin/birthing-person-status' + ` ${constants.PATCH_ID}`,
};

export const BIRTH_PARTNER = {
  LIST: 'admin/birth-partner-list' + ` ${constants.GET_URL_PARAMS}`,
  UPDATE_STATUS: 'admin/birth-partner-status' + ` ${constants.PATCH_ID}`,
};

export const FAMILY_FRIEND = {
  LIST: 'admin/family-friend-list' + ` ${constants.GET_URL_PARAMS}`,
  UPDATE_STATUS: 'admin/family-friend-status' + ` ${constants.PATCH_ID}`,
};

export const SUPPORT_CHECKLIST = {
  LIST: 'admin/list-support-check-list' + ` ${constants.GET_URL_PARAMS}`,
};

export const GIFT_REGISTRY = {
  LIST: 'admin/list-gift-registry' + ` ${constants.GET_URL_PARAMS}`,
};

export const QUESTION_RESPONSE = {
  LIST: 'admin/question-response-list' + ` ${constants.GET_URL_PARAMS}`,
};

export const CHAT_GROUP = {
  LIST: 'admin/chat-group-list' + ` ${constants.GET_URL_PARAMS}`,
};

export const CHAT_MESSAGE = {
  LIST: 'admin/chat-message-list' + ` ${constants.GET_URL_PARAMS}`,
};

export const DASHBOARD = {
  GET: 'admin/dashboard' + ` ${constants.GET_URL_PARAMS}`,
};

export const REPORTS = {
  USER_ENGAGEMENT: 'admin/reports/user-engagement' + ` ${constants.GET_URL_PARAMS}`,
  BIRTH_EVENTS: 'admin/reports/birth-events' + ` ${constants.GET_URL_PARAMS}`,
};

export const NOTIFICATIONS = {
  BULK_NOTIFICATION: 'admin/bulk-notification' + ` ${constants.POST_RAW}`,
};
