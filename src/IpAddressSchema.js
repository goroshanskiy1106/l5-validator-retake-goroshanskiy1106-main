export default class IpAddressSchema {
  constructor() {
    this.minLength = null;
    this.maxLength = null;
  }

  setIpAddressLengthConstraint(min, max = null) {
    this.minLength = min;
    this.maxLength = max;
    return this;
  }

  isValid(value) {
    if (typeof value !== 'string') {
      return false;
    }

    if (!value.startsWith('27')) {
      return false;
    }

    const rawSegments = value.split('.');
    if (rawSegments.length < 2) {
      return false;
    }

    const allSegmentsValid = rawSegments.every((segment) => {
      if (segment.length === 0 || !/^\d+$/.test(segment)) {
        return false;
      }

      const n = Number(segment);
      return n >= 0 && n <= 255;
    });

    if (!allSegmentsValid) {
      return false;
    }

    if (this.minLength === null) {
      return true;
    }

    const afterPrefix = value.slice(2);

    if (afterPrefix.length < this.minLength) {
      return false;
    }

    if (this.maxLength !== null && afterPrefix.length > this.maxLength) {
      return false;
    }

    return true;
  }
}
