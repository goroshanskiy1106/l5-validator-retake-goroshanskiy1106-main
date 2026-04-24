export default class UserSchema {
  constructor() {
    this.schemas = {};
  }

  shape(schemas) {
    this.schemas = schemas;
    return this;
  }

  isValid(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return false;
    }

    return Object.entries(this.schemas).every(([key, schema]) => schema.isValid(value[key]));
  }
}
