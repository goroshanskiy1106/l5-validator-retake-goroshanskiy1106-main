export default class PostalCodeSchema {
  constructor() {
    this.minLength = null;
    this.maxLength = null;
  }

  setPostalCodeLengthConstraint(min, max = null) {
    this.minLength = min;
    this.maxLength = max;
    return this;
  }

  isValid(value) {
    if (typeof value !== 'string') {
      return false;
    }

    if (!value.startsWith('ZIP_')) {
      return false;
    }

    const code = value.slice(4);

    if (this.minLength === null) {
      return true;
    }

    if (code.length < this.minLength) {
      return false;
    }

    if (this.maxLength !== null && code.length > this.maxLength) {
      return false;
    }

    return true;
  }
}
