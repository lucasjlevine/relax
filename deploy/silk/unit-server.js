#!/usr/bin/env node
/**
 * Silk / NGINX Unit entrypoint for Next standalone.
 *
 * Unit's unit-http ServerResponse implements setHeader/flushHeaders but not
 * appendHeader (Node 18.3+). Next.js 15.2+ calls appendHeader during SSR
 * (Vary headers), which otherwise throws and returns 500.
 *
 * build-web.sh renames Next's server.js → next-server.js and installs this
 * as the Unit startup-script.
 */
"use strict";

const http = require("http");
const ServerResponse = http.ServerResponse;

if (
  ServerResponse &&
  typeof ServerResponse.prototype.appendHeader !== "function"
) {
  ServerResponse.prototype.appendHeader = function appendHeader(name, value) {
    if (typeof name !== "string") {
      throw new TypeError("Name argument must be a string");
    }
    if (value === undefined) {
      throw new TypeError(
        'The "value" argument must be of type string or an instance of Buffer, TypedArray, or DataView. Received undefined'
      );
    }
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) {
        this.appendHeader(name, value[i]);
      }
      return this;
    }

    const existing = this.getHeader(name);
    if (existing === undefined) {
      this.setHeader(name, value);
    } else if (Array.isArray(existing)) {
      this.setHeader(name, existing.concat(value));
    } else {
      this.setHeader(name, [existing, value]);
    }
    return this;
  };
}

require("./next-server.js");
