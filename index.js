import PostalCodeSchema from './src/PostalCodeSchema.js';
import IpAddressSchema from './src/IpAddressSchema.js';
import UserSchema from './src/UserSchema.js';

export default class Validator {
  postalCode() {
    return new PostalCodeSchema();
  }

  ipAddress() {
    return new IpAddressSchema();
  }

  user() {
    return new UserSchema();
  }
}
