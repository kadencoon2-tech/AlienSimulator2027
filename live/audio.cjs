var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// package/load-native.cjs
var require_load_native = __commonJS({
  "package/load-native.cjs"(exports2, module2) {
    module2.exports = require(process.platform==="win32"?"./audio.node":"./audio-linux.node");
  }
});

// package/js/lib/utils.js
var require_utils = __commonJS({
  "package/js/lib/utils.js"(exports2) {
    exports2.isFunction = function isFunction(val) {
      return Object.prototype.toString.call(val) == "[object Function]" || Object.prototype.toString.call(val) == "[object AsyncFunction]";
    };
    var kEnumerableProperty = { __proto__: null };
    kEnumerableProperty.enumerable = true;
    Object.freeze(kEnumerableProperty);
    exports2.kEnumerableProperty = kEnumerableProperty;
    var kHiddenProperty = { __proto__: null };
    kHiddenProperty.enumerable = false;
    Object.freeze(kHiddenProperty);
    exports2.kHiddenProperty = kHiddenProperty;
  }
});

// package/js/Events.js
var require_Events = __commonJS({
  "package/js/Events.js"(exports2, module2) {
    var { kEnumerableProperty } = require_utils();
    var OfflineAudioCompletionEvent = class extends Event {
      #renderedBuffer = null;
      constructor(type, eventInitDict) {
        super(type);
        if (typeof eventInitDict !== "object" || eventInitDict === null || !("renderedBuffer" in eventInitDict)) {
          throw TypeError(`Failed to construct 'OfflineAudioCompletionEvent': Invalid 'OfflineAudioCompletionEventInit' dict given`);
        }
        this.#renderedBuffer = eventInitDict.renderedBuffer;
      }
      get renderedBuffer() {
        return this.#renderedBuffer;
      }
    };
    Object.defineProperties(OfflineAudioCompletionEvent.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "OfflineAudioCompletionEvent"
      },
      renderedBuffer: kEnumerableProperty
    });
    var AudioProcessingEvent = class extends Event {
      #playbackTime = null;
      #inputBuffer = null;
      #outputBuffer = null;
      constructor(type, eventInitDict) {
        if (typeof eventInitDict !== "object" || eventInitDict === null || !("playbackTime" in eventInitDict) || !("inputBuffer" in eventInitDict) || !("outputBuffer" in eventInitDict)) {
          throw TypeError(`Failed to construct 'AudioProcessingEvent': Invalid 'AudioProcessingEventInit' dict given`);
        }
        super(type);
        this.#playbackTime = eventInitDict.playbackTime;
        this.#inputBuffer = eventInitDict.inputBuffer;
        this.#outputBuffer = eventInitDict.outputBuffer;
      }
      get playbackTime() {
        return this.#playbackTime;
      }
      get inputBuffer() {
        return this.#inputBuffer;
      }
      get outputBuffer() {
        return this.#outputBuffer;
      }
    };
    Object.defineProperties(AudioProcessingEvent.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioProcessingEvent"
      },
      playbackTime: kEnumerableProperty,
      inputBuffer: kEnumerableProperty,
      outputBuffer: kEnumerableProperty
    });
    var AudioRenderCapacityEvent = class extends Event {
      #timestamp = 0;
      #averageLoad = 0;
      #peakLoad = 0;
      #underrunRatio = 0;
      constructor(type, eventInitDict) {
        if (typeof eventInitDict !== "object" || eventInitDict === null || !("timestamp" in eventInitDict) || !("averageLoad" in eventInitDict) || !("peakLoad" in eventInitDict) || !("underrunRatio" in eventInitDict)) {
          throw TypeError(`Failed to construct 'AudioRenderCapacityEvent': Invalid 'AudioRenderCapacityEventInit' dict given`);
        }
        super(type);
        this.#timestamp = eventInitDict.timestamp;
        this.#averageLoad = eventInitDict.averageLoad;
        this.#peakLoad = eventInitDict.peakLoad;
        this.#underrunRatio = eventInitDict.underrunRatio;
      }
      get timestamp() {
        return this.#timestamp;
      }
      get averageLoad() {
        return this.#averageLoad;
      }
      get peakLoad() {
        return this.#peakLoad;
      }
      get underrunRatio() {
        return this.#underrunRatio;
      }
    };
    Object.defineProperties(AudioRenderCapacityEvent.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioRenderCapacityEvent"
      },
      timestamp: kEnumerableProperty,
      averageLoad: kEnumerableProperty,
      peakLoad: kEnumerableProperty,
      underrunRatio: kEnumerableProperty
    });
    var ErrorEvent = class extends Event {
      #message = "";
      #filename = "";
      #lineno = 0;
      #colno = 0;
      #error = void 0;
      constructor(type, eventInitDict = {}) {
        super(type);
        if (eventInitDict && typeof eventInitDict.message === "string") {
          this.#message = eventInitDict.message;
        }
        if (eventInitDict && typeof eventInitDict.filename === "string") {
          this.#filename = eventInitDict.filename;
        }
        if (eventInitDict && Number.isFinite(eventInitDict.lineno)) {
          this.#lineno = eventInitDict.lineno;
        }
        if (eventInitDict && Number.isFinite(eventInitDict.colno)) {
          this.#colno = eventInitDict.colno;
        }
        if (eventInitDict && eventInitDict.error instanceof Error) {
          this.#error = eventInitDict.error;
        }
      }
      get message() {
        return this.#message;
      }
      get filename() {
        return this.#filename;
      }
      get lineno() {
        return this.#lineno;
      }
      get colno() {
        return this.#colno;
      }
      get error() {
        return this.#error;
      }
    };
    Object.defineProperties(ErrorEvent.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "ErrorEvent"
      },
      message: kEnumerableProperty,
      filename: kEnumerableProperty,
      lineno: kEnumerableProperty,
      colno: kEnumerableProperty,
      error: kEnumerableProperty
    });
    module2.exports.OfflineAudioCompletionEvent = OfflineAudioCompletionEvent;
    module2.exports.AudioProcessingEvent = AudioProcessingEvent;
    module2.exports.AudioRenderCapacityEvent = AudioRenderCapacityEvent;
    module2.exports.ErrorEvent = ErrorEvent;
  }
});

// package/js/lib/symbols.js
var require_symbols = __commonJS({
  "package/js/lib/symbols.js"(exports2, module2) {
    module2.exports.kNapiObj = Symbol("node-web-audio-api:napi-obj");
    module2.exports.kAudioBuffer = Symbol("node-web-audio-api:audio-buffer");
    module2.exports.kPrivateConstructor = Symbol("node-web-audio-api:private-constructor");
    module2.exports.kCreateProcessor = Symbol("node-web-audio-api:create-processor");
    module2.exports.kProcessorRegistered = Symbol("node-web-audio-api:processor-registered");
    module2.exports.kGetParameterDescriptors = Symbol("node-web-audio-api:get-parameter-descriptors");
    module2.exports.kWorkletRelease = Symbol("node-web-audio-api:worklet-release");
    module2.exports.kCheckProcessorsCreated = Symbol("node-web-audio-api:check-processor-created");
    module2.exports.kOnStateChange = Symbol.for("node-web-audio-api:onstatechange");
    module2.exports.kOnSinkChange = Symbol.for("node-web-audio-api:onsinkchange");
    module2.exports.kOnComplete = Symbol.for("node-web-audio-api:oncomplete");
    module2.exports.kOnEnded = Symbol.for("node-web-audio-api:onended");
    module2.exports.kOnAudioProcess = Symbol.for("node-web-audio-api:onaudioprocess");
    module2.exports.kOnUpdate = Symbol.for("node-web-audio-api:onupdate");
  }
});

// node_modules/caller/index.js
var require_caller = __commonJS({
  "node_modules/caller/index.js"(exports2, module2) {
    "use strict";
    var assert = require("assert");
    module2.exports = function(depth) {
      var pst, stack, file, frame, startIdx;
      pst = Error.prepareStackTrace;
      Error.prepareStackTrace = function(_, stack2) {
        Error.prepareStackTrace = pst;
        return stack2;
      };
      stack = new Error().stack;
      startIdx = 0;
      while (startIdx < stack.length && stack[startIdx].getFileName() !== __filename) startIdx++;
      assert(startIdx < stack.length, "Unexpected: unable to find caller/index.js in the stack");
      depth = !depth || isNaN(depth) ? 1 : depth > stack.length - 2 ? stack.length - 2 : depth;
      stack = stack.slice(startIdx + depth + 1);
      do {
        frame = stack.shift();
        file = frame && frame.getFileName();
      } while (stack.length && file === "module.js");
      return file;
    };
  }
});

// package/js/AudioWorklet.js
var require_AudioWorklet = __commonJS({
  "package/js/AudioWorklet.js"(exports2, module2) {
    var {
      resolveObjectURL
    } = require("node:buffer");
    var {
      existsSync
    } = require("node:fs");
    var path = require("node:path");
    var {
      Worker,
      MessageChannel
    } = require("node:worker_threads");
    var {
      kProcessorRegistered,
      kGetParameterDescriptors,
      kCreateProcessor,
      kPrivateConstructor,
      kWorkletRelease,
      kCheckProcessorsCreated
    } = require_symbols();
    var {
      kEnumerableProperty
    } = require_utils();
    var caller = require_caller();
    var fetch = (...args) => import("node-fetch").then(({ default: fetch2 }) => fetch2(...args));
    var resolveModule = async (moduleUrl) => {
      let code = null;
      let absPathname = null;
      if (existsSync(moduleUrl)) {
        if (path.isAbsolute(moduleUrl)) {
          absPathname = moduleUrl;
        } else {
          absPathname = path.join(process.cwd(), moduleUrl);
        }
      } else if (moduleUrl.startsWith("http")) {
        try {
          const res = await fetch(moduleUrl);
          code = await res.text();
        } catch (err) {
          throw new DOMException(`Failed to execute 'addModule' on 'AudioWorklet': ${err.message}`, "AbortError");
        }
      } else if (moduleUrl.startsWith("blob:")) {
        try {
          const blob = resolveObjectURL(moduleUrl);
          code = await blob.text();
        } catch (err) {
          throw new DOMException(`Failed to execute 'addModule' on 'AudioWorklet': ${err.message}`, "AbortError");
        }
      } else {
        const callerSite = caller(2);
        if (callerSite.startsWith("http")) {
          const baseUrl = callerSite.substring(0, callerSite.lastIndexOf("/"));
          const url = baseUrl + "/" + moduleUrl;
          try {
            const res = await fetch(url);
            code = await res.text();
          } catch (err) {
            throw new DOMException(`Failed to execute 'addModule' on 'AudioWorklet': ${err.message}`, "AbortError");
          }
        } else {
          const dirname = callerSite.substring(0, callerSite.lastIndexOf(path.sep));
          const absDirname = dirname.replace("file://", "");
          const pathname = path.join(absDirname, moduleUrl);
          if (existsSync(pathname)) {
            absPathname = pathname;
          } else {
            try {
              absPathname = require.resolve(moduleUrl, { paths: [process.cwd()] });
            } catch {
              throw new DOMException(`Failed to execute 'addModule' on 'AudioWorklet': Cannot resolve module ${moduleUrl}`, "AbortError");
            }
          }
        }
      }
      return { absPathname, code };
    };
    var AudioWorklet = class {
      #workletId = null;
      #sampleRate = null;
      #port = null;
      #idPromiseMap = /* @__PURE__ */ new Map();
      #promiseId = 0;
      #workletParamDescriptorsMap = /* @__PURE__ */ new Map();
      #pendingCreateProcessors = /* @__PURE__ */ new Set();
      constructor(options) {
        if (typeof options !== "object" || options[kPrivateConstructor] !== true) {
          throw new TypeError("Illegal constructor");
        }
        this.#workletId = options.workletId;
        this.#sampleRate = options.sampleRate;
      }
      #bindEvents() {
        this.#port.on("message", (event) => {
          switch (event.cmd) {
            case "node-web-audio-api:worklet:module-added": {
              const { promiseId } = event;
              const { resolve } = this.#idPromiseMap.get(promiseId);
              this.#idPromiseMap.delete(promiseId);
              resolve();
              break;
            }
            case "node-web-audio-api:worklet:add-module-failed": {
              const { promiseId, err } = event;
              const { reject } = this.#idPromiseMap.get(promiseId);
              this.#idPromiseMap.delete(promiseId);
              reject(err);
              break;
            }
            case "node-web-audio-api:worlet:processor-registered": {
              const { name, parameterDescriptors } = event;
              this.#workletParamDescriptorsMap.set(name, parameterDescriptors);
              break;
            }
            case "node-web-audio-api:worklet:processor-created": {
              const { id } = event;
              this.#pendingCreateProcessors.delete(id);
              break;
            }
          }
        });
      }
      get port() {
        return this.#port;
      }
      async addModule(moduleUrl) {
        const resolved = await resolveModule(moduleUrl);
        if (!this.#port) {
          await new Promise((resolve) => {
            const workletPathname = path.join(__dirname, "AudioWorkletGlobalScope.js");
            this.#port = new Worker(workletPathname, {
              workerData: {
                workletId: this.#workletId,
                sampleRate: this.#sampleRate
              }
            });
            this.#port.on("online", resolve);
            this.#bindEvents();
          });
        }
        const promiseId = this.#promiseId++;
        await new Promise((resolve, reject) => {
          this.#idPromiseMap.set(promiseId, { resolve, reject });
          this.#port.postMessage({
            cmd: "node-web-audio-api:worklet:add-module",
            moduleUrl: resolved.absPathname,
            code: resolved.code,
            promiseId
          });
        });
      }
      // For OfflineAudioContext only, check that all processors have been properly
      // created before actual `startRendering`
      async [kCheckProcessorsCreated]() {
        return new Promise(async (resolve) => {
          while (this.#pendingCreateProcessors.size !== 0) {
            await new Promise((resolve2) => setTimeout(resolve2, 0));
          }
          resolve();
        });
      }
      [kProcessorRegistered](name) {
        return Array.from(this.#workletParamDescriptorsMap.keys()).includes(name);
      }
      [kGetParameterDescriptors](name) {
        return this.#workletParamDescriptorsMap.get(name);
      }
      [kCreateProcessor](name, options, id) {
        this.#pendingCreateProcessors.add(id);
        const { port1, port2 } = new MessageChannel();
        this.#port.postMessage({
          cmd: "node-web-audio-api:worklet:create-processor",
          name,
          id,
          options,
          port: port2
        }, [port2]);
        return port1;
      }
      async [kWorkletRelease]() {
        if (this.#port) {
          await new Promise((resolve) => {
            this.#port.on("exit", resolve);
            this.#port.postMessage({
              cmd: "node-web-audio-api:worklet:exit"
            });
          });
        }
      }
    };
    Object.defineProperties(AudioWorklet, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioWorklet.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioWorklet"
      },
      addModule: kEnumerableProperty,
      port: kEnumerableProperty
    });
    module2.exports = AudioWorklet;
  }
});

// package/js/BaseAudioContext.js
var require_BaseAudioContext = __commonJS({
  "package/js/BaseAudioContext.js"(exports2, module2) {
    var {
      isFunction,
      kEnumerableProperty,
      kHiddenProperty
    } = require_utils();
    var {
      kNapiObj,
      kPrivateConstructor
    } = require_symbols();
    var AudioWorklet = require_AudioWorklet();
    module2.exports = (jsExport2, _nativeBinding) => {
      class BaseAudioContext extends EventTarget {
        #audioWorklet = null;
        #destination = null;
        #listener = null;
        constructor(options) {
          if (typeof options !== "object" || !(kNapiObj in options)) {
            throw new TypeError("Illegal constructor");
          }
          super();
          Object.defineProperty(this, kNapiObj, {
            value: options[kNapiObj],
            ...kHiddenProperty
          });
          this.#audioWorklet = new AudioWorklet({
            [kPrivateConstructor]: true,
            workletId: this[kNapiObj].workletId,
            sampleRate: this[kNapiObj].sampleRate
          });
          this.#destination = new jsExport2.AudioDestinationNode(this, {
            [kNapiObj]: this[kNapiObj].destination
          });
        }
        get audioWorklet() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          return this.#audioWorklet;
        }
        get destination() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          return this.#destination;
        }
        get listener() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          if (this.#listener === null) {
            this.#listener = new jsExport2.AudioListener({
              [kNapiObj]: this[kNapiObj].listener
            });
          }
          return this.#listener;
        }
        get sampleRate() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          return this[kNapiObj].sampleRate;
        }
        get currentTime() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          return this[kNapiObj].currentTime;
        }
        // @todo - implement in upstream crate + pass to AudioWorkletGlobalScope
        // get renderQuantumSize() {
        //   if (!(this instanceof BaseAudioContext)) {
        //     throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
        //   }
        //   return this[kNapiObj].renderQuantumSize;
        // }
        get state() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          return this[kNapiObj].state;
        }
        get onstatechange() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          return this._statechange || null;
        }
        set onstatechange(value) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          if (isFunction(value) || value === null) {
            this._statechange = value;
          }
        }
        // This is not exactly what the spec says, but if we reject the promise
        // when decodeErrorCallback is present the program will crash in an
        // unexpected manner
        // cf. https://webaudio.github.io/web-audio-api/#dom-baseaudiocontext-decodeaudiodata
        async decodeAudioData(arrayBuffer, decodeSuccessCallback = void 0, decodeErrorCallback = void 0) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'decodeAudioData' on 'BaseAudioContext': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(arrayBuffer instanceof ArrayBuffer)) {
            throw new TypeError('Failed to execute "decodeAudioData": parameter 1 is not of type "ArrayBuffer"');
          }
          try {
            const nativeAudioBuffer = await this[kNapiObj].decodeAudioData(arrayBuffer);
            const audioBuffer = new jsExport2.AudioBuffer({
              [kNapiObj]: nativeAudioBuffer
            });
            if (isFunction(decodeSuccessCallback)) {
              decodeSuccessCallback(audioBuffer);
            } else {
              return audioBuffer;
            }
          } catch (err) {
            const error = new DOMException(`Failed to execute 'decodeAudioData': ${err.message}`, "EncodingError");
            if (isFunction(decodeErrorCallback)) {
              decodeErrorCallback(error);
            } else {
              throw error;
            }
          }
        }
        createBuffer(numberOfChannels, length, sampleRate) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          if (arguments.length < 3) {
            throw new TypeError(`Failed to execute 'createBuffer' on 'BaseAudioContext': 3 argument required, but only ${arguments.length} present`);
          }
          const options = {};
          if (numberOfChannels !== void 0) {
            options.numberOfChannels = numberOfChannels;
          }
          if (length !== void 0) {
            options.length = length;
          }
          if (sampleRate !== void 0) {
            options.sampleRate = sampleRate;
          }
          return new jsExport2.AudioBuffer(options);
        }
        createPeriodicWave(real, imag) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          if (arguments.length < 2) {
            throw new TypeError(`Failed to execute 'createPeriodicWave' on 'BaseAudioContext': 2 argument required, but only ${arguments.length} present`);
          }
          const options = {};
          if (real !== void 0) {
            options.real = real;
          }
          if (imag !== void 0) {
            options.imag = imag;
          }
          return new jsExport2.PeriodicWave(this, options);
        }
        // --------------------------------------------------------------------
        // Factory Methods (use the patched AudioNodes)
        // --------------------------------------------------------------------
        createScriptProcessor(bufferSize = 0, numberOfInputChannels = 2, numberOfOutputChannels = 2) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {
            bufferSize,
            numberOfInputChannels,
            numberOfOutputChannels
          };
          return new jsExport2.ScriptProcessorNode(this, options);
        }
        createAnalyser() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.AnalyserNode(this, options);
        }
        createBufferSource() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.AudioBufferSourceNode(this, options);
        }
        createBiquadFilter() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.BiquadFilterNode(this, options);
        }
        createChannelMerger(numberOfInputs = 6) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {
            numberOfInputs
          };
          return new jsExport2.ChannelMergerNode(this, options);
        }
        createChannelSplitter(numberOfOutputs = 6) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {
            numberOfOutputs
          };
          return new jsExport2.ChannelSplitterNode(this, options);
        }
        createConstantSource() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.ConstantSourceNode(this, options);
        }
        createConvolver() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.ConvolverNode(this, options);
        }
        createDelay(maxDelayTime = 1) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {
            maxDelayTime
          };
          return new jsExport2.DelayNode(this, options);
        }
        createDynamicsCompressor() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.DynamicsCompressorNode(this, options);
        }
        createGain() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.GainNode(this, options);
        }
        createIIRFilter(feedforward, feedback) {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {
            feedforward,
            feedback
          };
          return new jsExport2.IIRFilterNode(this, options);
        }
        createOscillator() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.OscillatorNode(this, options);
        }
        createPanner() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.PannerNode(this, options);
        }
        createStereoPanner() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.StereoPannerNode(this, options);
        }
        createWaveShaper() {
          if (!(this instanceof BaseAudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BaseAudioContext'");
          }
          const options = {};
          return new jsExport2.WaveShaperNode(this, options);
        }
      }
      Object.defineProperties(BaseAudioContext, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 0
        }
      });
      Object.defineProperties(BaseAudioContext.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "BaseAudioContext"
        },
        createScriptProcessor: kEnumerableProperty,
        createAnalyser: kEnumerableProperty,
        createBufferSource: kEnumerableProperty,
        createBiquadFilter: kEnumerableProperty,
        createChannelMerger: kEnumerableProperty,
        createChannelSplitter: kEnumerableProperty,
        createConstantSource: kEnumerableProperty,
        createConvolver: kEnumerableProperty,
        createDelay: kEnumerableProperty,
        createDynamicsCompressor: kEnumerableProperty,
        createGain: kEnumerableProperty,
        createIIRFilter: kEnumerableProperty,
        createOscillator: kEnumerableProperty,
        createPanner: kEnumerableProperty,
        createStereoPanner: kEnumerableProperty,
        createWaveShaper: kEnumerableProperty,
        listener: kEnumerableProperty,
        destination: kEnumerableProperty,
        sampleRate: kEnumerableProperty,
        currentTime: kEnumerableProperty,
        state: kEnumerableProperty,
        onstatechange: kEnumerableProperty,
        decodeAudioData: kEnumerableProperty,
        createBuffer: kEnumerableProperty,
        createPeriodicWave: kEnumerableProperty
      });
      return BaseAudioContext;
    };
  }
});

// node_modules/webidl-conversions/lib/index.js
var require_lib = __commonJS({
  "node_modules/webidl-conversions/lib/index.js"(exports2) {
    "use strict";
    function makeException(ErrorType, message, options) {
      if (options.globals) {
        ErrorType = options.globals[ErrorType.name];
      }
      return new ErrorType(`${options.context ? options.context : "Value"} ${message}.`);
    }
    function toNumber(value, options) {
      if (typeof value === "bigint") {
        throw makeException(TypeError, "is a BigInt which cannot be converted to a number", options);
      }
      if (!options.globals) {
        return Number(value);
      }
      return options.globals.Number(value);
    }
    function evenRound(x) {
      if (x > 0 && x % 1 === 0.5 && (x & 1) === 0 || x < 0 && x % 1 === -0.5 && (x & 1) === 1) {
        return censorNegativeZero(Math.floor(x));
      }
      return censorNegativeZero(Math.round(x));
    }
    function integerPart(n) {
      return censorNegativeZero(Math.trunc(n));
    }
    function sign(x) {
      return x < 0 ? -1 : 1;
    }
    function modulo(x, y) {
      const signMightNotMatch = x % y;
      if (sign(y) !== sign(signMightNotMatch)) {
        return signMightNotMatch + y;
      }
      return signMightNotMatch;
    }
    function censorNegativeZero(x) {
      return x === 0 ? 0 : x;
    }
    function createIntegerConversion(bitLength, { unsigned }) {
      let lowerBound, upperBound;
      if (unsigned) {
        lowerBound = 0;
        upperBound = 2 ** bitLength - 1;
      } else {
        lowerBound = -(2 ** (bitLength - 1));
        upperBound = 2 ** (bitLength - 1) - 1;
      }
      const twoToTheBitLength = 2 ** bitLength;
      const twoToOneLessThanTheBitLength = 2 ** (bitLength - 1);
      return (value, options = {}) => {
        let x = toNumber(value, options);
        x = censorNegativeZero(x);
        if (options.enforceRange) {
          if (!Number.isFinite(x)) {
            throw makeException(TypeError, "is not a finite number", options);
          }
          x = integerPart(x);
          if (x < lowerBound || x > upperBound) {
            throw makeException(
              TypeError,
              `is outside the accepted range of ${lowerBound} to ${upperBound}, inclusive`,
              options
            );
          }
          return x;
        }
        if (!Number.isNaN(x) && options.clamp) {
          x = Math.min(Math.max(x, lowerBound), upperBound);
          x = evenRound(x);
          return x;
        }
        if (!Number.isFinite(x) || x === 0) {
          return 0;
        }
        x = integerPart(x);
        if (x >= lowerBound && x <= upperBound) {
          return x;
        }
        x = modulo(x, twoToTheBitLength);
        if (!unsigned && x >= twoToOneLessThanTheBitLength) {
          return x - twoToTheBitLength;
        }
        return x;
      };
    }
    function createLongLongConversion(bitLength, { unsigned }) {
      const upperBound = Number.MAX_SAFE_INTEGER;
      const lowerBound = unsigned ? 0 : Number.MIN_SAFE_INTEGER;
      const asBigIntN = unsigned ? BigInt.asUintN : BigInt.asIntN;
      return (value, options = {}) => {
        let x = toNumber(value, options);
        x = censorNegativeZero(x);
        if (options.enforceRange) {
          if (!Number.isFinite(x)) {
            throw makeException(TypeError, "is not a finite number", options);
          }
          x = integerPart(x);
          if (x < lowerBound || x > upperBound) {
            throw makeException(
              TypeError,
              `is outside the accepted range of ${lowerBound} to ${upperBound}, inclusive`,
              options
            );
          }
          return x;
        }
        if (!Number.isNaN(x) && options.clamp) {
          x = Math.min(Math.max(x, lowerBound), upperBound);
          x = evenRound(x);
          return x;
        }
        if (!Number.isFinite(x) || x === 0) {
          return 0;
        }
        let xBigInt = BigInt(integerPart(x));
        xBigInt = asBigIntN(bitLength, xBigInt);
        return Number(xBigInt);
      };
    }
    exports2.any = (value) => {
      return value;
    };
    exports2.undefined = () => {
      return void 0;
    };
    exports2.boolean = (value) => {
      return Boolean(value);
    };
    exports2.byte = createIntegerConversion(8, { unsigned: false });
    exports2.octet = createIntegerConversion(8, { unsigned: true });
    exports2.short = createIntegerConversion(16, { unsigned: false });
    exports2["unsigned short"] = createIntegerConversion(16, { unsigned: true });
    exports2.long = createIntegerConversion(32, { unsigned: false });
    exports2["unsigned long"] = createIntegerConversion(32, { unsigned: true });
    exports2["long long"] = createLongLongConversion(64, { unsigned: false });
    exports2["unsigned long long"] = createLongLongConversion(64, { unsigned: true });
    exports2.double = (value, options = {}) => {
      const x = toNumber(value, options);
      if (!Number.isFinite(x)) {
        throw makeException(TypeError, "is not a finite floating-point value", options);
      }
      return x;
    };
    exports2["unrestricted double"] = (value, options = {}) => {
      const x = toNumber(value, options);
      return x;
    };
    exports2.float = (value, options = {}) => {
      const x = toNumber(value, options);
      if (!Number.isFinite(x)) {
        throw makeException(TypeError, "is not a finite floating-point value", options);
      }
      if (Object.is(x, -0)) {
        return x;
      }
      const y = Math.fround(x);
      if (!Number.isFinite(y)) {
        throw makeException(TypeError, "is outside the range of a single-precision floating-point value", options);
      }
      return y;
    };
    exports2["unrestricted float"] = (value, options = {}) => {
      const x = toNumber(value, options);
      if (isNaN(x)) {
        return x;
      }
      if (Object.is(x, -0)) {
        return x;
      }
      return Math.fround(x);
    };
    exports2.DOMString = (value, options = {}) => {
      if (options.treatNullAsEmptyString && value === null) {
        return "";
      }
      if (typeof value === "symbol") {
        throw makeException(TypeError, "is a symbol, which cannot be converted to a string", options);
      }
      const StringCtor = options.globals ? options.globals.String : String;
      return StringCtor(value);
    };
    exports2.ByteString = (value, options = {}) => {
      const x = exports2.DOMString(value, options);
      let c;
      for (let i = 0; (c = x.codePointAt(i)) !== void 0; ++i) {
        if (c > 255) {
          throw makeException(TypeError, "is not a valid ByteString", options);
        }
      }
      return x;
    };
    exports2.USVString = (value, options = {}) => {
      const S = exports2.DOMString(value, options);
      const n = S.length;
      const U = [];
      for (let i = 0; i < n; ++i) {
        const c = S.charCodeAt(i);
        if (c < 55296 || c > 57343) {
          U.push(String.fromCodePoint(c));
        } else if (56320 <= c && c <= 57343) {
          U.push(String.fromCodePoint(65533));
        } else if (i === n - 1) {
          U.push(String.fromCodePoint(65533));
        } else {
          const d = S.charCodeAt(i + 1);
          if (56320 <= d && d <= 57343) {
            const a = c & 1023;
            const b = d & 1023;
            U.push(String.fromCodePoint((2 << 15) + (2 << 9) * a + b));
            ++i;
          } else {
            U.push(String.fromCodePoint(65533));
          }
        }
      }
      return U.join("");
    };
    exports2.object = (value, options = {}) => {
      if (value === null || typeof value !== "object" && typeof value !== "function") {
        throw makeException(TypeError, "is not an object", options);
      }
      return value;
    };
    var abByteLengthGetter = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
    var sabByteLengthGetter = typeof SharedArrayBuffer === "function" ? Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get : null;
    function isNonSharedArrayBuffer(value) {
      try {
        abByteLengthGetter.call(value);
        return true;
      } catch {
        return false;
      }
    }
    function isSharedArrayBuffer(value) {
      try {
        sabByteLengthGetter.call(value);
        return true;
      } catch {
        return false;
      }
    }
    function isArrayBufferDetached(value) {
      try {
        new Uint8Array(value);
        return false;
      } catch {
        return true;
      }
    }
    exports2.ArrayBuffer = (value, options = {}) => {
      if (!isNonSharedArrayBuffer(value)) {
        if (options.allowShared && !isSharedArrayBuffer(value)) {
          throw makeException(TypeError, "is not an ArrayBuffer or SharedArrayBuffer", options);
        }
        throw makeException(TypeError, "is not an ArrayBuffer", options);
      }
      if (isArrayBufferDetached(value)) {
        throw makeException(TypeError, "is a detached ArrayBuffer", options);
      }
      return value;
    };
    var dvByteLengthGetter = Object.getOwnPropertyDescriptor(DataView.prototype, "byteLength").get;
    exports2.DataView = (value, options = {}) => {
      try {
        dvByteLengthGetter.call(value);
      } catch (e) {
        throw makeException(TypeError, "is not a DataView", options);
      }
      if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
        throw makeException(TypeError, "is backed by a SharedArrayBuffer, which is not allowed", options);
      }
      if (isArrayBufferDetached(value.buffer)) {
        throw makeException(TypeError, "is backed by a detached ArrayBuffer", options);
      }
      return value;
    };
    var typedArrayNameGetter = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(Uint8Array).prototype,
      Symbol.toStringTag
    ).get;
    [
      Int8Array,
      Int16Array,
      Int32Array,
      Uint8Array,
      Uint16Array,
      Uint32Array,
      Uint8ClampedArray,
      Float32Array,
      Float64Array
    ].forEach((func) => {
      const { name } = func;
      const article = /^[AEIOU]/u.test(name) ? "an" : "a";
      exports2[name] = (value, options = {}) => {
        if (!ArrayBuffer.isView(value) || typedArrayNameGetter.call(value) !== name) {
          throw makeException(TypeError, `is not ${article} ${name} object`, options);
        }
        if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
          throw makeException(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", options);
        }
        if (isArrayBufferDetached(value.buffer)) {
          throw makeException(TypeError, "is a view on a detached ArrayBuffer", options);
        }
        return value;
      };
    });
    exports2.ArrayBufferView = (value, options = {}) => {
      if (!ArrayBuffer.isView(value)) {
        throw makeException(TypeError, "is not a view on an ArrayBuffer or SharedArrayBuffer", options);
      }
      if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
        throw makeException(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", options);
      }
      if (isArrayBufferDetached(value.buffer)) {
        throw makeException(TypeError, "is a view on a detached ArrayBuffer", options);
      }
      return value;
    };
    exports2.BufferSource = (value, options = {}) => {
      if (ArrayBuffer.isView(value)) {
        if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
          throw makeException(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", options);
        }
        if (isArrayBufferDetached(value.buffer)) {
          throw makeException(TypeError, "is a view on a detached ArrayBuffer", options);
        }
        return value;
      }
      if (!options.allowShared && !isNonSharedArrayBuffer(value)) {
        throw makeException(TypeError, "is not an ArrayBuffer or a view on one", options);
      }
      if (options.allowShared && !isSharedArrayBuffer(value) && !isNonSharedArrayBuffer(value)) {
        throw makeException(TypeError, "is not an ArrayBuffer, SharedArrayBuffer, or a view on one", options);
      }
      if (isArrayBufferDetached(value)) {
        throw makeException(TypeError, "is a detached ArrayBuffer", options);
      }
      return value;
    };
    exports2.DOMTimeStamp = exports2["unsigned long long"];
  }
});

// package/js/lib/errors.js
var require_errors = __commonJS({
  "package/js/lib/errors.js"(exports2) {
    var { EOL } = require("os");
    var path = require("path");
    var internalPath = path.join("node-web-audio-api", "js");
    var internalRe = new RegExp(internalPath);
    function overrideStack(originalError, newError) {
      const stack = originalError.stack.replace(originalError.message, newError.message);
      const lines = stack.split(EOL);
      for (let i = lines.length - 1; i > 0; i--) {
        const line = lines[i];
        if (internalRe.test(line)) {
          lines.splice(i, 1);
        }
      }
      newError.stack = lines.join(EOL);
    }
    exports2.throwSanitizedError = function throwSanitizedError(err) {
      let originalMessage = err.message;
      originalMessage = originalMessage.replace("assertion `left != right` failed: ", "");
      originalMessage = originalMessage.replace("assertion `left == right` failed: ", "");
      originalMessage = originalMessage.split(EOL)[0];
      if (originalMessage.startsWith("TypeError")) {
        const msg = originalMessage.replace(/^TypeError - /, "");
        const error = new TypeError(msg);
        overrideStack(err, error);
        throw error;
      } else if (originalMessage.startsWith("RangeError")) {
        const msg = originalMessage.replace(/^RangeError - /, "");
        const error = new RangeError(msg);
        overrideStack(err, error);
        throw error;
      }
      if (originalMessage.startsWith("NotSupportedError")) {
        const msg = originalMessage.replace(/^NotSupportedError - /, "");
        const error = new DOMException(msg, "NotSupportedError");
        overrideStack(err, error);
        throw error;
      } else if (originalMessage.startsWith("InvalidStateError")) {
        const msg = originalMessage.replace(/^InvalidStateError - /, "");
        const error = new DOMException(msg, "InvalidStateError");
        overrideStack(err, error);
        throw error;
      } else if (originalMessage.startsWith("IndexSizeError")) {
        const msg = originalMessage.replace(/^IndexSizeError - /, "");
        const error = new DOMException(msg, "IndexSizeError");
        overrideStack(err, error);
        throw error;
      } else if (originalMessage.startsWith("InvalidAccessError")) {
        const msg = originalMessage.replace(/^InvalidAccessError - /, "");
        const error = new DOMException(msg, "InvalidAccessError");
        overrideStack(err, error);
        throw error;
      } else if (originalMessage.startsWith("NotFoundError")) {
        const msg = originalMessage.replace(/^NotFoundError - /, "");
        const error = new DOMException(msg, "NotFoundError");
        overrideStack(err, error);
        throw error;
      }
      console.warn("[lib/errors.js] Unexpected Rust error", err);
      throw err;
    };
  }
});

// package/js/lib/events.js
var require_events = __commonJS({
  "package/js/lib/events.js"(exports2, module2) {
    var { isFunction } = require_utils();
    module2.exports.propagateEvent = function propagateEvent(eventTarget, event) {
      if (isFunction(eventTarget[`on${event.type}`])) {
        eventTarget[`on${event.type}`](event);
      }
      eventTarget.dispatchEvent(event);
    };
  }
});

// package/js/AudioContext.js
var require_AudioContext = __commonJS({
  "package/js/AudioContext.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      kNapiObj,
      kOnStateChange,
      kOnSinkChange,
      kWorkletRelease
    } = require_symbols();
    var {
      propagateEvent
    } = require_events();
    var contextId = 0;
    module2.exports = function(jsExport2, nativeBinding2) {
      class AudioContext extends jsExport2.BaseAudioContext {
        #sinkId = "";
        #renderCapacity = null;
        #onsinkchange = null;
        constructor(options = {}) {
          if (typeof options !== "object") {
            throw new TypeError(`Failed to construct 'AudioContext': The provided value is not of type 'AudioContextOptions'`);
          }
          let targetOptions = {};
          if (options.latencyHint !== void 0) {
            if (["balanced", "interactive", "playback"].includes(options.latencyHint)) {
              targetOptions.latencyHint = conversions["DOMString"](options.latencyHint);
            } else {
              targetOptions.latencyHint = conversions["double"](options.latencyHint, {
                context: `Failed to construct 'AudioContext': Failed to read the 'sinkId' property from AudioNodeOptions: The provided value (${options.latencyHint})`
              });
            }
          } else {
            targetOptions.latencyHint = "interactive";
          }
          if (options.sampleRate !== void 0) {
            targetOptions.sampleRate = conversions["float"](options.sampleRate, {
              context: `Failed to construct 'AudioContext': Failed to read the 'sinkId' property from AudioNodeOptions: The provided value (${options.sampleRate})`
            });
          } else {
            targetOptions.sampleRate = null;
          }
          if (options.sinkId !== void 0) {
            if (typeof options.sinkId === "object") {
              if (!("type" in options.sinkId) || options.sinkId.type !== "none") {
                throw TypeError(`Failed to construct 'AudioContext': Failed to read the 'sinkId' property from AudioNodeOptions: Failed to read the 'type' property from 'AudioSinkOptions': The provided value (${options.sinkId.type}) is not a valid enum value of type AudioSinkType.`);
              }
              targetOptions.sinkId = "none";
            } else {
              targetOptions.sinkId = conversions["DOMString"](options.sinkId, {
                context: `Failed to construct 'AudioContext': Failed to read the 'sinkId' property from AudioNodeOptions:  Failed to read the 'type' property from 'AudioSinkOptions': The provided value (${options.sinkId})`
              });
            }
          } else {
            targetOptions.sinkId = "";
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.AudioContext(targetOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super({ [kNapiObj]: napiObj });
          if (options.sinkId !== void 0) {
            this.#sinkId = options.sinkId;
          }
          this.#renderCapacity = new jsExport2.AudioRenderCapacity({
            [kNapiObj]: this[kNapiObj].renderCapacity
          });
          this[kNapiObj][kOnStateChange] = function(err, rawEvent) {
            const event = new Event(rawEvent.type);
            propagateEvent(this, event);
          }.bind(this);
          this[kNapiObj][kOnSinkChange] = function(err, rawEvent) {
            const event = new Event(rawEvent.type);
            propagateEvent(this, event);
          }.bind(this);
          this[kNapiObj].listen_to_events();
          const id = contextId++;
          const kAudioContextId = Symbol(`node-web-audio-api:audio-context-${id}`);
          Object.defineProperty(process, kAudioContextId, {
            __proto__: null,
            enumerable: false,
            configurable: true,
            value: this
          });
          const keepAwakeId = setInterval(() => {
          }, 10 * 1e3);
          this.addEventListener("statechange", () => {
            if (this.state === "closed") {
              delete process[kAudioContextId];
              clearTimeout(keepAwakeId);
            }
          });
          if (process.WPT_TEST_RUNNER) {
            process.WPT_TEST_RUNNER.once("cleanup", () => this.close());
          }
        }
        get baseLatency() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          return this[kNapiObj].baseLatency;
        }
        get outputLatency() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          return this[kNapiObj].outputLatency;
        }
        get sinkId() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          return this.#sinkId;
        }
        get renderCapacity() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          return this.#renderCapacity;
        }
        get onsinkchange() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          return this.#onsinkchange;
        }
        set onsinkchange(value) {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          if (isFunction(value) || value === null) {
            this.#onsinkchange = value;
          }
        }
        getOutputTimestamp() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          throw new Error(`AudioContext::getOutputTimestamp is not yet implemented`);
        }
        async resume() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          await this[kNapiObj].resume();
        }
        async suspend() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          await this[kNapiObj].suspend();
        }
        async close() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          await this.audioWorklet[kWorkletRelease]();
          await this[kNapiObj].close();
        }
        async setSinkId(sinkId) {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'setSinkId' on 'AudioContext': 1 argument required, but only ${arguments.length} present`);
          }
          let targetSinkId = "";
          if (typeof sinkId === "object") {
            if (!("type" in sinkId) || sinkId.type !== "none") {
              throw new TypeError(`Failed to execute 'setSinkId' on 'AudioContext': Failed to read the 'type' property from 'AudioSinkOptions': The provided value '${sinkId.type}' is not a valid enum value of type AudioSinkType.`);
            }
            targetSinkId = "none";
          } else {
            targetSinkId = conversions["DOMString"](sinkId, {
              context: `Failed to execute 'setSinkId' on 'AudioContext': Failed to read the 'type' property from 'AudioSinkOptions': The provided value '${sinkId.type}'`
            });
          }
          this.#sinkId = sinkId;
          try {
            this[kNapiObj].setSinkId(targetSinkId);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        // online context only AudioNodes
        createMediaStreamSource(mediaStream) {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'createMediaStreamSource' on 'AudioContext': 1 argument required, but only ${arguments.length} present`);
          }
          const options = {
            mediaStream
          };
          return new jsExport2.MediaStreamAudioSourceNode(this, options);
        }
        createMediaElementSource() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          throw new Error(`AudioContext::createMediaElementSource() is not yet implemented, cf. https://github.com/ircam-ismm/node-web-audio-api/issues/91 for more information`);
        }
        createMediaStreamTrackSource() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          throw new Error(`AudioContext::createMediaStreamTrackSource() is not yet implemented, cf. https://github.com/ircam-ismm/node-web-audio-api/issues/91 for more information`);
        }
        createMediaStreamDestination() {
          if (!(this instanceof AudioContext)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioContext'");
          }
          throw new Error(`AudioContext::createMediaStreamDestination() is not yet implemented, cf. https://github.com/ircam-ismm/node-web-audio-api/issues/91 for more information`);
        }
      }
      Object.defineProperties(AudioContext, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 0
        }
      });
      Object.defineProperties(AudioContext.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "AudioContext"
        },
        baseLatency: kEnumerableProperty,
        outputLatency: kEnumerableProperty,
        sinkId: kEnumerableProperty,
        renderCapacity: kEnumerableProperty,
        onsinkchange: kEnumerableProperty,
        getOutputTimestamp: kEnumerableProperty,
        resume: kEnumerableProperty,
        suspend: kEnumerableProperty,
        close: kEnumerableProperty,
        setSinkId: kEnumerableProperty,
        createMediaStreamSource: kEnumerableProperty,
        createMediaElementSource: kEnumerableProperty,
        createMediaStreamTrackSource: kEnumerableProperty,
        createMediaStreamDestination: kEnumerableProperty
      });
      return AudioContext;
    };
  }
});

// package/js/OfflineAudioContext.js
var require_OfflineAudioContext = __commonJS({
  "package/js/OfflineAudioContext.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      propagateEvent
    } = require_events();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      kNapiObj,
      kWorkletRelease,
      kOnStateChange,
      kOnComplete,
      kCheckProcessorsCreated
    } = require_symbols();
    module2.exports = function patchOfflineAudioContext(jsExport2, nativeBinding2) {
      class OfflineAudioContext extends jsExport2.BaseAudioContext {
        #renderedBuffer = null;
        constructor(...args) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'OfflineAudioContext': 1 argument required, but only ${arguments.length} present`);
          }
          if (arguments.length === 1) {
            const options = args[0];
            if (typeof options !== "object") {
              throw new TypeError(`Failed to construct 'OfflineAudioContext': argument 1 is not of type 'OfflineAudioContextOptions'`);
            }
            if (options.length === void 0) {
              throw new TypeError(`Failed to construct 'OfflineAudioContext': Failed to read the 'length' property from 'OfflineAudioContextOptions': Required member is undefined.`);
            }
            if (options.sampleRate === void 0) {
              throw new TypeError(`Failed to construct 'OfflineAudioContext': Failed to read the 'sampleRate' property from 'OfflineAudioContextOptions': Required member is undefined.`);
            }
            if (options.numberOfChannels === void 0) {
              options.numberOfChannels = 1;
            }
            args = [
              options.numberOfChannels,
              options.length,
              options.sampleRate
            ];
          }
          let [numberOfChannels, length, sampleRate] = args;
          numberOfChannels = conversions["unsigned long"](numberOfChannels, {
            enforceRange: true,
            context: `Failed to construct 'OfflineAudioContext': Failed to read the 'numberOfChannels' property from OfflineContextOptions; The provided value (${numberOfChannels})`
          });
          length = conversions["unsigned long"](length, {
            enforceRange: true,
            context: `Failed to construct 'OfflineAudioContext': Failed to read the 'length' property from OfflineContextOptions; The provided value (${length})`
          });
          sampleRate = conversions["float"](sampleRate, {
            context: `Failed to construct 'OfflineAudioContext': Failed to read the 'sampleRate' property from OfflineContextOptions; The provided value (${sampleRate})`
          });
          let napiObj;
          try {
            napiObj = new nativeBinding2.OfflineAudioContext(numberOfChannels, length, sampleRate);
          } catch (err) {
            throwSanitizedError(err);
          }
          super({ [kNapiObj]: napiObj });
          this[kNapiObj][kOnStateChange] = function(_err, rawEvent) {
            const event = new Event(rawEvent.type);
            propagateEvent(this, event);
          }.bind(this);
          this[kNapiObj][kOnComplete] = function(err, rawEvent) {
            this.#renderedBuffer = new jsExport2.AudioBuffer({ [kNapiObj]: rawEvent.renderedBuffer });
            const event = new jsExport2.OfflineAudioCompletionEvent(rawEvent.type, {
              renderedBuffer: this.#renderedBuffer
            });
            setImmediate(() => {
              propagateEvent(this, event);
            }, 0);
          }.bind(this);
        }
        get length() {
          if (!(this instanceof OfflineAudioContext)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'OfflineAudioContext'`);
          }
          return this[kNapiObj].length;
        }
        get oncomplete() {
          if (!(this instanceof OfflineAudioContext)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'OfflineAudioContext'`);
          }
          return this._complete || null;
        }
        set oncomplete(value) {
          if (!(this instanceof OfflineAudioContext)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'OfflineAudioContext'`);
          }
          if (isFunction(value) || value === null) {
            this._complete = value;
          }
        }
        async startRendering() {
          if (!(this instanceof OfflineAudioContext)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'OfflineAudioContext'`);
          }
          await this.audioWorklet[kCheckProcessorsCreated]();
          let _nativeAudioBuffer;
          try {
            _nativeAudioBuffer = await this[kNapiObj].startRendering();
          } catch (err) {
            throwSanitizedError(err);
          }
          await this.audioWorklet[kWorkletRelease]();
          return this.#renderedBuffer;
        }
        async resume() {
          if (!(this instanceof OfflineAudioContext)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'OfflineAudioContext'`);
          }
          try {
            await this[kNapiObj].resume();
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        async suspend(suspendTime) {
          if (!(this instanceof OfflineAudioContext)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'OfflineAudioContext'`);
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'suspend' on 'OfflineAudioContext': 1 argument required, but only ${arguments.length} present`);
          }
          suspendTime = conversions["double"](suspendTime, {
            context: `Failed to execute 'suspend' on 'OfflineAudioContext': argument 1`
          });
          try {
            await this[kNapiObj].suspend(suspendTime);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(OfflineAudioContext, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(OfflineAudioContext.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "OfflineAudioContext"
        },
        length: kEnumerableProperty,
        oncomplete: kEnumerableProperty,
        startRendering: kEnumerableProperty,
        resume: kEnumerableProperty,
        suspend: kEnumerableProperty
      });
      return OfflineAudioContext;
    };
  }
});

// package/js/lib/cast.js
var require_cast = __commonJS({
  "package/js/lib/cast.js"(exports2) {
    exports2.toSanitizedSequence = function toSanitizedSequence(data, targetCtor) {
      if (data.buffer && data.buffer instanceof ArrayBuffer || Array.isArray(data)) {
        data = new targetCtor(data);
      } else {
        throw new TypeError(`cannot be converted to sequence of ${targetCtor}`);
      }
      for (let i = 0; i < data.length; i++) {
        if (!Number.isFinite(data[i])) {
          throw new TypeError(`should contain only finite values`);
        }
      }
      return data;
    };
  }
});

// package/js/AudioParam.js
var require_AudioParam = __commonJS({
  "package/js/AudioParam.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kEnumerableProperty,
      kHiddenProperty
    } = require_utils();
    var {
      kNapiObj
    } = require_symbols();
    var AudioParam = class _AudioParam {
      constructor(options) {
        if (typeof options !== "object" || !(kNapiObj in options) || options[kNapiObj]["Symbol.toStringTag"] !== "AudioParam") {
          throw new TypeError("Illegal constructor");
        }
        Object.defineProperty(this, kNapiObj, {
          value: options[kNapiObj],
          ...kHiddenProperty
        });
      }
      get value() {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        return this[kNapiObj].value;
      }
      set value(value) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        value = conversions["float"](value, {
          context: `Failed to set the 'value' property on 'AudioParam': The provided float value`
        });
        try {
          this[kNapiObj].value = value;
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      get automationRate() {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        return this[kNapiObj].automationRate;
      }
      set automationRate(value) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (!["a-rate", "k-rate"].includes(value)) {
          console.warn(`Failed to set the 'automationRate' property on 'AudioParam': Value '${value}' is not a valid 'AutomationRate' enum value`);
          return;
        }
        try {
          this[kNapiObj].automationRate = value;
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      get defaultValue() {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        return this[kNapiObj].defaultValue;
      }
      get minValue() {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        return this[kNapiObj].minValue;
      }
      get maxValue() {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        return this[kNapiObj].maxValue;
      }
      setValueAtTime(value, startTime) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 2) {
          throw new TypeError(`Failed to execute 'setValueAtTime' on 'AudioParam': 2 argument required, but only ${arguments.length} present`);
        }
        value = conversions["float"](value, {
          context: `Failed to execute 'setValueAtTime' on 'AudioParam': Parameter 1`
        });
        startTime = conversions["double"](startTime, {
          context: `Failed to execute 'setValueAtTime' on 'AudioParam': Parameter 2`
        });
        try {
          this[kNapiObj].setValueAtTime(value, startTime);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
      linearRampToValueAtTime(value, endTime) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 2) {
          throw new TypeError(`Failed to execute 'linearRampToValueAtTime' on 'AudioParam': 2 argument required, but only ${arguments.length} present`);
        }
        value = conversions["float"](value, {
          context: `Failed to execute 'linearRampToValueAtTime' on 'AudioParam': Parameter 1`
        });
        endTime = conversions["double"](endTime, {
          context: `Failed to execute 'linearRampToValueAtTime' on 'AudioParam': Parameter 2`
        });
        try {
          this[kNapiObj].linearRampToValueAtTime(value, endTime);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
      exponentialRampToValueAtTime(value, endTime) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 2) {
          throw new TypeError(`Failed to execute 'exponentialRampToValueAtTime' on 'AudioParam': 2 argument required, but only ${arguments.length} present`);
        }
        value = conversions["float"](value, {
          context: `Failed to execute 'exponentialRampToValueAtTime' on 'AudioParam': Parameter 1`
        });
        endTime = conversions["double"](endTime, {
          context: `Failed to execute 'exponentialRampToValueAtTime' on 'AudioParam': Parameter 2`
        });
        try {
          this[kNapiObj].exponentialRampToValueAtTime(value, endTime);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
      setTargetAtTime(target, startTime, timeConstant) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 3) {
          throw new TypeError(`Failed to execute 'setTargetAtTime' on 'AudioParam': 3 argument required, but only ${arguments.length} present`);
        }
        target = conversions["float"](target, {
          context: `Failed to execute 'setTargetAtTime' on 'AudioParam': Parameter 1`
        });
        startTime = conversions["double"](startTime, {
          context: `Failed to execute 'setTargetAtTime' on 'AudioParam': Parameter 2`
        });
        timeConstant = conversions["float"](timeConstant, {
          context: `Failed to execute 'setTargetAtTime' on 'AudioParam': Parameter 3`
        });
        try {
          this[kNapiObj].setTargetAtTime(target, startTime, timeConstant);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
      setValueCurveAtTime(values, startTime, duration) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 3) {
          throw new TypeError(`Failed to execute 'setValueCurveAtTime' on 'AudioParam': 3 argument required, but only ${arguments.length} present`);
        }
        try {
          values = toSanitizedSequence(values, Float32Array);
        } catch (err) {
          throw new TypeError(`Failed to execute 'setValueCurveAtTime': Parameter 1 ${err.message}`);
        }
        startTime = conversions["double"](startTime, {
          context: `Failed to execute 'setValueCurveAtTime' on 'AudioParam': Parameter 2`
        });
        duration = conversions["double"](duration, {
          context: `Failed to execute 'setValueCurveAtTime' on 'AudioParam': Parameter 3`
        });
        try {
          this[kNapiObj].setValueCurveAtTime(values, startTime, duration);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
      cancelScheduledValues(cancelTime) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 1) {
          throw new TypeError(`Failed to execute 'cancelScheduledValues' on 'AudioParam': 1 argument required, but only ${arguments.length} present`);
        }
        cancelTime = conversions["double"](cancelTime, {
          context: `Failed to execute 'cancelScheduledValues' on 'AudioParam': Parameter 1`
        });
        try {
          this[kNapiObj].cancelScheduledValues(cancelTime);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
      cancelAndHoldAtTime(cancelTime) {
        if (!(this instanceof _AudioParam)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioParam'");
        }
        if (arguments.length < 1) {
          throw new TypeError(`Failed to execute 'cancelAndHoldAtTime' on 'AudioParam': 1 argument required, but only ${arguments.length} present`);
        }
        cancelTime = conversions["double"](cancelTime, {
          context: `Failed to execute 'cancelAndHoldAtTime' on 'AudioParam': Parameter 1`
        });
        try {
          this[kNapiObj].cancelAndHoldAtTime(cancelTime);
        } catch (err) {
          throwSanitizedError(err);
        }
        return this;
      }
    };
    Object.defineProperties(AudioParam, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioParam.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioParam"
      },
      value: kEnumerableProperty,
      automationRate: kEnumerableProperty,
      defaultValue: kEnumerableProperty,
      minValue: kEnumerableProperty,
      maxValue: kEnumerableProperty,
      setValueAtTime: kEnumerableProperty,
      linearRampToValueAtTime: kEnumerableProperty,
      exponentialRampToValueAtTime: kEnumerableProperty,
      setTargetAtTime: kEnumerableProperty,
      setValueCurveAtTime: kEnumerableProperty,
      cancelScheduledValues: kEnumerableProperty,
      cancelAndHoldAtTime: kEnumerableProperty
    });
    module2.exports = AudioParam;
  }
});

// package/js/AudioNode.js
var require_AudioNode = __commonJS({
  "package/js/AudioNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kEnumerableProperty,
      kHiddenProperty
    } = require_utils();
    var {
      kNapiObj
    } = require_symbols();
    var AudioParam = require_AudioParam();
    var AudioNode = class _AudioNode extends EventTarget {
      #context = null;
      constructor(context, options) {
        if (typeof options !== "object" || !(kNapiObj in options)) {
          throw new TypeError("Illegal constructor");
        }
        super(options[kNapiObj]);
        this.#context = context;
        Object.defineProperty(this, kNapiObj, {
          value: options[kNapiObj],
          ...kHiddenProperty
        });
      }
      get context() {
        return this.#context;
      }
      get numberOfInputs() {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        return this[kNapiObj].numberOfInputs;
      }
      get numberOfOutputs() {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        return this[kNapiObj].numberOfOutputs;
      }
      get channelCount() {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        return this[kNapiObj].channelCount;
      }
      set channelCount(value) {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        value = conversions["unsigned long"](value, {
          context: `Failed to set the 'channelCount' property on 'AudioNode': Value`
        });
        try {
          this[kNapiObj].channelCount = value;
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      get channelCountMode() {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        return this[kNapiObj].channelCountMode;
      }
      set channelCountMode(value) {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        if (!["max", "clamped-max", "explicit"].includes(value)) {
          console.warn(`Failed to set the 'channelCountMode' property on 'AudioNode': Value '${value}' is not a valid 'ChannelCountMode' enum value`);
          return;
        }
        try {
          this[kNapiObj].channelCountMode = value;
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      get channelInterpretation() {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        return this[kNapiObj].channelInterpretation;
      }
      set channelInterpretation(value) {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        if (!["speakers", "discrete"].includes(value)) {
          console.warn(`Failed to set the 'channelInterpretation' property on 'AudioNode': Value '${value}' is not a valid 'ChannelInterpretation' enum value`);
          return;
        }
        try {
          this[kNapiObj].channelInterpretation = value;
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      connect(...args) {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        if (arguments.length < 1) {
          throw new TypeError(`Failed to execute 'connect' on 'AudioNode': 1 argument required, but only ${arguments.length} present`);
        }
        let destination;
        let output;
        let input;
        if (args[0] instanceof _AudioNode) {
          destination = args[0][kNapiObj];
          if (args[1] !== void 0) {
            output = conversions["unsigned long"](args[1], {
              enforceRange: true,
              context: "Failed to execute 'connect' on 'AudioNode':"
            });
          } else {
            output = 0;
          }
          if (args[2] !== void 0) {
            input = conversions["unsigned long"](args[2], {
              enforceRange: true,
              context: "Failed to execute 'connect' on 'AudioNode':"
            });
          } else {
            input = 0;
          }
        } else if (args[0] instanceof AudioParam) {
          if (arguments.length > 2) {
            throw new TypeError("Failed to execute 'connect' on 'AudioNode': parameter 1 is not of type 'AudioNode'");
          }
          destination = args[0][kNapiObj];
          if (args[1] !== void 0) {
            output = conversions["unsigned long"](args[1], {
              enforceRange: true,
              context: "Failed to execute 'connect' on 'AudioNode':"
            });
          } else {
            output = 0;
          }
          input = 0;
        } else {
          throw new TypeError("Failed to execute 'connect' on 'AudioNode': Overload resolution failed");
        }
        try {
          this[kNapiObj].connect(destination, output, input);
        } catch (err) {
          throwSanitizedError(err);
        }
        return args[0];
      }
      disconnect(...args) {
        if (!(this instanceof _AudioNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioNode'");
        }
        if (arguments.length > 2) {
          if (args[0] instanceof _AudioNode) {
            const destination = args[0][kNapiObj];
            const output = conversions["unsigned long"](args[1], {
              enforceRange: true,
              context: "Failed to execute 'disconnect' on 'AudioNode':"
            });
            const input = conversions["unsigned long"](args[2], {
              enforceRange: true,
              context: "Failed to execute 'disconnect' on 'AudioNode':"
            });
            try {
              return this[kNapiObj].disconnect(destination, output, input);
            } catch (err) {
              throwSanitizedError(err);
            }
          } else {
            throw new TypeError("Failed to execute 'disconnect' on 'AudioNode': : Overload resolution failed");
          }
        } else if (arguments.length === 2) {
          if (args[0] instanceof _AudioNode || args[0] instanceof AudioParam) {
            const destination = args[0][kNapiObj];
            const output = conversions["unsigned long"](args[1], {
              enforceRange: true,
              context: "Failed to execute 'disconnect' on 'AudioNode':"
            });
            try {
              return this[kNapiObj].disconnect(destination, output);
            } catch (err) {
              throwSanitizedError(err);
            }
          } else {
            throw new TypeError("Failed to execute 'disconnect' on 'AudioNode': : Overload resolution failed");
          }
        } else if (arguments.length === 1) {
          if (args[0] instanceof _AudioNode || args[0] instanceof AudioParam) {
            const destination = args[0][kNapiObj];
            try {
              return this[kNapiObj].disconnect(destination);
            } catch (err) {
              throwSanitizedError(err);
            }
          } else if (Number.isFinite(args[0])) {
            const output = conversions["unsigned long"](args[0], {
              enforceRange: true,
              context: "Failed to execute 'disconnect' on 'AudioNode':"
            });
            try {
              return this[kNapiObj].disconnect(output);
            } catch (err) {
              throwSanitizedError(err);
            }
          }
        }
        try {
          this[kNapiObj].disconnect();
        } catch (err) {
          throwSanitizedError(err);
        }
      }
    };
    Object.defineProperties(AudioNode, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioNode.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioNode"
      },
      context: kEnumerableProperty,
      numberOfInputs: kEnumerableProperty,
      numberOfOutputs: kEnumerableProperty,
      channelCount: kEnumerableProperty,
      channelCountMode: kEnumerableProperty,
      channelInterpretation: kEnumerableProperty,
      connect: kEnumerableProperty,
      disconnect: kEnumerableProperty
    });
    module2.exports = AudioNode;
  }
});

// package/js/ScriptProcessorNode.js
var require_ScriptProcessorNode = __commonJS({
  "package/js/ScriptProcessorNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer,
      kOnAudioProcess
    } = require_symbols();
    var {
      propagateEvent
    } = require_events();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class ScriptProcessorNode extends AudioNode {
        #onaudioprocess = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'ScriptProcessorNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'ScriptProcessorNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'ScriptProcessorNode': argument 2 is not of type 'ScriptProcessorNodeOptions'");
          }
          if (options && options.bufferSize !== void 0 && options.bufferSize !== 0) {
            parsedOptions.bufferSize = conversions["unsigned long"](options.bufferSize, {
              enforceRange: true,
              context: `Failed to construct 'ScriptProcessorNode': Failed to read the 'bufferSize' property from ScriptProcessorNodeOptions: The provided value '${options.bufferSize}'`
            });
          } else {
            parsedOptions.bufferSize = 256;
          }
          if (options && options.numberOfInputChannels !== void 0) {
            parsedOptions.numberOfInputChannels = conversions["unsigned long"](options.numberOfInputChannels, {
              enforceRange: true,
              context: `Failed to construct 'ScriptProcessorNode': Failed to read the 'numberOfInputChannels' property from ScriptProcessorNodeOptions: The provided value '${options.numberOfInputChannels}'`
            });
          } else {
            parsedOptions.numberOfInputChannels = 2;
          }
          if (options && options.numberOfOutputChannels !== void 0) {
            parsedOptions.numberOfOutputChannels = conversions["unsigned long"](options.numberOfOutputChannels, {
              enforceRange: true,
              context: `Failed to construct 'ScriptProcessorNode': Failed to read the 'numberOfOutputChannels' property from ScriptProcessorNodeOptions: The provided value '${options.numberOfOutputChannels}'`
            });
          } else {
            parsedOptions.numberOfOutputChannels = 2;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'ScriptProcessorNode': Failed to read the 'channelCount' property from ScriptProcessorNodeOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'ScriptProcessorNode': Failed to read the 'channelCount' property from ScriptProcessorNodeOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'ScriptProcessorNode': Failed to read the 'channelInterpretation' property from ScriptProcessorNodeOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.ScriptProcessorNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this[kNapiObj][kOnAudioProcess] = function(err, rawEvent) {
            const audioProcessingEventInit = {
              playbackTime: rawEvent.playbackTime,
              inputBuffer: new jsExport2.AudioBuffer({ [kNapiObj]: rawEvent.inputBuffer }),
              outputBuffer: new jsExport2.AudioBuffer({ [kNapiObj]: rawEvent.outputBuffer })
            };
            const event = new jsExport2.AudioProcessingEvent("audioprocess", audioProcessingEventInit);
            propagateEvent(this, event);
          }.bind(this);
          this[kNapiObj].listen_to_events();
        }
        get bufferSize() {
          if (!(this instanceof ScriptProcessorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ScriptProcessorNode'");
          }
          return this[kNapiObj].bufferSize;
        }
        get onaudioprocess() {
          if (!(this instanceof ScriptProcessorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ScriptProcessorNode'");
          }
          return this.#onaudioprocess;
        }
        set onaudioprocess(value) {
          if (!(this instanceof ScriptProcessorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ScriptProcessorNode'");
          }
          if (isFunction(value) || value === null) {
            this.#onaudioprocess = value;
          }
        }
      }
      Object.defineProperties(ScriptProcessorNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 0
        }
      });
      Object.defineProperties(ScriptProcessorNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "ScriptProcessorNode"
        },
        bufferSize: kEnumerableProperty,
        onaudioprocess: kEnumerableProperty
      });
      return ScriptProcessorNode;
    };
  }
});

// package/js/AudioParamMap.js
var require_AudioParamMap = __commonJS({
  "package/js/AudioParamMap.js"(exports2, module2) {
    var {
      kPrivateConstructor
    } = require_symbols();
    var {
      kEnumerableProperty
    } = require_utils();
    var AudioParamMap = class {
      #parameters = null;
      constructor(options) {
        if (typeof options !== "object" || options[kPrivateConstructor] !== true) {
          throw new TypeError("Illegal constructor");
        }
        this.#parameters = options.parameters;
      }
      get size() {
        return this.#parameters.size;
      }
      entries() {
        return this.#parameters.entries();
      }
      keys() {
        return this.#parameters.keys();
      }
      values() {
        return this.#parameters.values();
      }
      forEach(func) {
        return this.#parameters.forEach(func);
      }
      get(name) {
        return this.#parameters.get(name);
      }
      has(name) {
        return this.#parameters.has(name);
      }
    };
    Object.defineProperties(AudioParamMap, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioParamMap.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioParamMap"
      },
      [Symbol.iterator]: {
        value: AudioParamMap.prototype.entries,
        enumerable: false,
        configurable: true,
        writable: true
      },
      size: {
        __proto__: null,
        enumerable: true,
        configurable: true
      },
      entries: kEnumerableProperty,
      keys: kEnumerableProperty,
      values: kEnumerableProperty,
      forEach: kEnumerableProperty,
      get: kEnumerableProperty,
      has: kEnumerableProperty
    });
    module2.exports = AudioParamMap;
  }
});

// package/js/AudioWorkletNode.js
var require_AudioWorkletNode = __commonJS({
  "package/js/AudioWorkletNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kProcessorRegistered,
      kGetParameterDescriptors,
      kPrivateConstructor,
      kCreateProcessor
    } = require_symbols();
    var {
      kEnumerableProperty
    } = require_utils();
    var {
      propagateEvent
    } = require_events();
    var {
      ErrorEvent
    } = require_Events();
    var AudioNode = require_AudioNode();
    var AudioParamMap = require_AudioParamMap();
    var IMPLEMENTATION_MAX_NUMBER_OF_CHANNELS = 32;
    module2.exports = (jsExport2, nativeBinding2) => {
      class AudioWorkletNode extends AudioNode {
        #port = null;
        #parameters = {};
        constructor(context, name, options) {
          if (arguments.length < 2) {
            throw new TypeError(`Failed to construct 'AudioWorkletNode': 2 arguments required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'AudioWorkletNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedName = conversions["DOMString"](name, {
            context: `Failed to construct 'AudioWorkletNode': The given 'AudioWorkletProcessor' name`
          });
          if (!context.audioWorklet[kProcessorRegistered](parsedName)) {
            throw new DOMException(`Failed to construct 'AudioWorkletNode': processor '${parsedName}' is not registered in 'AudioWorklet'`, "InvalidStateError");
          }
          const parsedOptions = {};
          if (options && (typeof options !== "object" || options === null)) {
            throw new TypeError("Failed to construct 'AudioWorkletNode': argument 3 is not of type 'AudioWorkletNodeOptions'");
          }
          if (options && options.numberOfInputs !== void 0) {
            parsedOptions.numberOfInputs = conversions["unsigned long"](options.numberOfInputs, {
              enforceRange: true,
              context: `Failed to construct 'AudioWorkletNode': Failed to read the 'numberOfInputs' property from AudioWorkletNodeOptions: The provided value (${options.numberOfInputs}})`
            });
          } else {
            parsedOptions.numberOfInputs = 1;
          }
          if (options && options.numberOfOutputs !== void 0) {
            parsedOptions.numberOfOutputs = conversions["unsigned long"](options.numberOfOutputs, {
              enforceRange: true,
              context: `Failed to construct 'AudioWorkletNode': Failed to read the 'numberOfOutputs' property from AudioWorkletNodeOptions: The provided value (${options.numberOfOutputs}})`
            });
          } else {
            parsedOptions.numberOfOutputs = 1;
          }
          if (options && options.outputChannelCount !== void 0) {
            try {
              parsedOptions.outputChannelCount = toSanitizedSequence(options.outputChannelCount, Uint32Array);
            } catch (err) {
              throw new TypeError(`Failed to construct 'AudioWorkletNode': Failed to read the 'outputChannelCount' property from AudioWorkletNodeOptions: The provided value ${err.message}`);
            }
            parsedOptions.outputChannelCount.forEach((value, index) => {
              if (value <= 0 || value > IMPLEMENTATION_MAX_NUMBER_OF_CHANNELS) {
                throw new DOMException(`Failed to construct 'AudioWorkletNode': Invalid 'outputChannelCount' property from AudioWorkletNodeOptions: Value at index ${index} in outside supported range [1, 32]`, "NotSupportedError");
              }
            });
            if (parsedOptions.numberOfOutputs !== parsedOptions.outputChannelCount.length) {
              throw new DOMException(`Failed to construct 'AudioWorkletNode': Invalid 'outputChannelCount' property from AudioWorkletNodeOptions: 'outputChannelCount' length (${parsedOptions.outputChannelCount.length}) does not equal 'numberOfOutputs' (${parsedOptions.numberOfOutputs})`, "IndexSizeError");
            }
          } else {
            if (parsedOptions.numberOfInputs === 1 && parsedOptions.numberOfOutputs === 1) {
              parsedOptions.outputChannelCount = new Uint32Array(0);
            } else {
              parsedOptions.outputChannelCount = new Uint32Array(parsedOptions.numberOfOutputs);
              parsedOptions.outputChannelCount.fill(1);
            }
          }
          if (options && options.parameterData !== void 0) {
            if (typeof options.parameterData === "object" && options.parameterData !== null) {
              parsedOptions.parameterData = {};
              for (let [key, value] of Object.entries(options.parameterData)) {
                const parsedKey = conversions["DOMString"](key, {
                  context: `Failed to construct 'AudioWorkletNode': Invalid 'parameterData' property from AudioWorkletNodeOptions: Invalid key (${key})`
                });
                const parsedValue = conversions["double"](value, {
                  context: `Failed to construct 'AudioWorkletNode': Invalid 'parameterData' property from AudioWorkletNodeOptions: Invalid value for key ${parsedKey}`
                });
                parsedOptions.parameterData[parsedKey] = parsedValue;
              }
            } else {
              throw new TypeError(`Failed to construct 'AudioWorkletNode': Invalid 'parameterData' property from AudioWorkletNodeOptions: 'outputChannelCount' length (${parsedOptions.outputChannelCount.length}) does not equal 'numberOfOutputs' (${parsedOptions.numberOfOutputs})`);
            }
          } else {
            parsedOptions.parameterData = {};
          }
          if (options && options.processorOptions !== void 0) {
            if (typeof options.processorOptions === "object" && options.processorOptions !== null) {
              parsedOptions.processorOptions = Object.assign({}, options.processorOptions);
            } else {
              throw new TypeError(`Failed to construct 'AudioWorkletNode': Invalid 'processorOptions' property from AudioWorkletNodeOptions: 'processorOptions' is not an object`);
            }
          } else {
            parsedOptions.processorOptions = {};
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'AudioWorkletNode': Failed to read the 'channelCount' property from AudioWorkletNodeOptions: The provided value '${options.channelCount}'`
            });
            if (parsedOptions.channelCount <= 0 || parsedOptions.channelCount > IMPLEMENTATION_MAX_NUMBER_OF_CHANNELS) {
              throw new DOMException(`Failed to construct 'AudioWorkletNode': Invalid 'channelCount' property: Number of channels: ${parsedOptions.channelCount} is outside range [1, 32]`, "NotSupportedError");
            }
          }
          if (options && options.channelCountMode !== void 0) {
            if (!["max", "clamped-max", "explicit"].includes(options.channelCountMode)) {
              throw new TypeError(`Failed to construct 'AudioWorkletNode': Failed to read the 'channelCountMode' property from 'AudioNodeOptions': The provided value '${options.channelCountMode}' is not a valid enum value of type ChannelCountMode`);
            }
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'AudioWorkletNode': Failed to read the 'channelCount' property from AudioWorkletNodeOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            if (!["speakers", "discrete"].includes(options.channelInterpretation)) {
              throw new TypeError(`Failed to construct 'AudioWorkletNode': Failed to read the 'channelInterpretation' property from 'AudioNodeOptions': The provided value '${options.channelInterpretation}' is not a valid enum value of type ChannelCountMode`);
            }
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'AudioWorkletNode': Failed to read the 'channelInterpretation' property from AudioWorkletNodeOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          const parameterDescriptors = context.audioWorklet[kGetParameterDescriptors](parsedName);
          let napiObj;
          try {
            napiObj = new nativeBinding2.AudioWorkletNode(
              context[kNapiObj],
              parsedName,
              parsedOptions,
              parameterDescriptors
            );
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          let parameters = /* @__PURE__ */ new Map();
          for (let name2 in this[kNapiObj].parameters) {
            const audioParam = new jsExport2.AudioParam({
              [kNapiObj]: this[kNapiObj].parameters[name2]
            });
            parameters.set(name2, audioParam);
          }
          this.#parameters = new AudioParamMap({
            [kPrivateConstructor]: true,
            parameters
          });
          this.#port = context.audioWorklet[kCreateProcessor](
            parsedName,
            parsedOptions,
            napiObj.id
          );
          this.#port.on("message", (msg) => {
            switch (msg.cmd) {
              case "node-web-audio-api:worklet:ctor-error": {
                const message = `Failed to construct '${parsedName}' AudioWorkletProcessor: ${msg.err.message}`;
                const event = new ErrorEvent("processorerror", { message, error: msg.err });
                propagateEvent(this, event);
                break;
              }
              case "node-web-audio-api:worklet:process-invalid": {
                const message = `Failed to execute 'process' on '${parsedName}' AudioWorkletProcessor: ${msg.err.message}`;
                const error = new TypeError(message);
                error.stack = msg.err.stack.replace(msg.err.message, message);
                const event = new ErrorEvent("processorerror", { message, error });
                propagateEvent(this, event);
                break;
              }
              case "node-web-audio-api:worklet:process-error": {
                const message = `Failed to execute 'process' on '${parsedName}' AudioWorkletProcessor: ${msg.err.message}`;
                const event = new ErrorEvent("processorerror", { message, error: msg.err });
                propagateEvent(this, event);
                break;
              }
            }
          });
        }
        get parameters() {
          if (!(this instanceof AudioWorkletNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioWorkletNode'");
          }
          return this.#parameters;
        }
        get port() {
          if (!(this instanceof AudioWorkletNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioWorkletNode'");
          }
          return this.#port;
        }
      }
      Object.defineProperties(AudioWorkletNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 2
        }
      });
      Object.defineProperties(AudioWorkletNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "AudioWorkletNode"
        },
        parameters: kEnumerableProperty,
        port: kEnumerableProperty
      });
      return AudioWorkletNode;
    };
  }
});

// package/js/AnalyserNode.js
var require_AnalyserNode = __commonJS({
  "package/js/AnalyserNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class AnalyserNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'AnalyserNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'AnalyserNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'AnalyserNode': argument 2 is not of type 'AnalyserOptions'");
          }
          if (options && options.fftSize !== void 0) {
            parsedOptions.fftSize = conversions["unsigned long"](options.fftSize, {
              enforceRange: true,
              context: `Failed to construct 'AnalyserNode': Failed to read the 'fftSize' property from AnalyserOptions: The provided value (${options.fftSize}})`
            });
          } else {
            parsedOptions.fftSize = 2048;
          }
          if (options && options.maxDecibels !== void 0) {
            parsedOptions.maxDecibels = conversions["double"](options.maxDecibels, {
              context: `Failed to construct 'AnalyserNode': Failed to read the 'maxDecibels' property from AnalyserOptions: The provided value (${options.maxDecibels}})`
            });
          } else {
            parsedOptions.maxDecibels = -30;
          }
          if (options && options.minDecibels !== void 0) {
            parsedOptions.minDecibels = conversions["double"](options.minDecibels, {
              context: `Failed to construct 'AnalyserNode': Failed to read the 'minDecibels' property from AnalyserOptions: The provided value (${options.minDecibels}})`
            });
          } else {
            parsedOptions.minDecibels = -100;
          }
          if (options && options.smoothingTimeConstant !== void 0) {
            parsedOptions.smoothingTimeConstant = conversions["double"](options.smoothingTimeConstant, {
              context: `Failed to construct 'AnalyserNode': Failed to read the 'smoothingTimeConstant' property from AnalyserOptions: The provided value (${options.smoothingTimeConstant}})`
            });
          } else {
            parsedOptions.smoothingTimeConstant = 0.8;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'AnalyserNode': Failed to read the 'channelCount' property from AnalyserOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'AnalyserNode': Failed to read the 'channelCount' property from AnalyserOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'AnalyserNode': Failed to read the 'channelInterpretation' property from AnalyserOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.AnalyserNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
        }
        get fftSize() {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          return this[kNapiObj].fftSize;
        }
        set fftSize(value) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          value = conversions["unrestricted double"](value, {
            context: `Failed to set the 'fftSize' property on 'AnalyserNode': Value`
          });
          try {
            this[kNapiObj].fftSize = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get frequencyBinCount() {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          return this[kNapiObj].frequencyBinCount;
        }
        get minDecibels() {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          return this[kNapiObj].minDecibels;
        }
        set minDecibels(value) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'minDecibels' property on 'AnalyserNode': Value`
          });
          try {
            this[kNapiObj].minDecibels = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get maxDecibels() {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          return this[kNapiObj].maxDecibels;
        }
        set maxDecibels(value) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'maxDecibels' property on 'AnalyserNode': Value`
          });
          try {
            this[kNapiObj].maxDecibels = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get smoothingTimeConstant() {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          return this[kNapiObj].smoothingTimeConstant;
        }
        set smoothingTimeConstant(value) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'smoothingTimeConstant' property on 'AnalyserNode': Value`
          });
          try {
            this[kNapiObj].smoothingTimeConstant = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        getFloatFrequencyData(array) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'getFloatFrequencyData' on 'AnalyserNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(array instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFloatFrequencyData' on 'AnalyserNode': Parameter 1 is not of type 'Float32Array'`);
          }
          try {
            return this[kNapiObj].getFloatFrequencyData(array);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        getByteFrequencyData(array) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'getByteFrequencyData' on 'AnalyserNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(array instanceof Uint8Array)) {
            throw new TypeError(`Failed to execute 'getByteFrequencyData' on 'AnalyserNode': Parameter 1 is not of type 'Uint8Array'`);
          }
          try {
            return this[kNapiObj].getByteFrequencyData(array);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        getFloatTimeDomainData(array) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'getFloatTimeDomainData' on 'AnalyserNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(array instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFloatTimeDomainData' on 'AnalyserNode': Parameter 1 is not of type 'Float32Array'`);
          }
          try {
            return this[kNapiObj].getFloatTimeDomainData(array);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        getByteTimeDomainData(array) {
          if (!(this instanceof AnalyserNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AnalyserNode'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'getByteTimeDomainData' on 'AnalyserNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(array instanceof Uint8Array)) {
            throw new TypeError(`Failed to execute 'getByteTimeDomainData' on 'AnalyserNode': Parameter 1 is not of type 'Uint8Array'`);
          }
          try {
            return this[kNapiObj].getByteTimeDomainData(array);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(AnalyserNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(AnalyserNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "AnalyserNode"
        },
        fftSize: kEnumerableProperty,
        frequencyBinCount: kEnumerableProperty,
        minDecibels: kEnumerableProperty,
        maxDecibels: kEnumerableProperty,
        smoothingTimeConstant: kEnumerableProperty,
        getFloatFrequencyData: kEnumerableProperty,
        getByteFrequencyData: kEnumerableProperty,
        getFloatTimeDomainData: kEnumerableProperty,
        getByteTimeDomainData: kEnumerableProperty
      });
      return AnalyserNode;
    };
  }
});

// package/js/AudioScheduledSourceNode.js
var require_AudioScheduledSourceNode = __commonJS({
  "package/js/AudioScheduledSourceNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      propagateEvent
    } = require_events();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      kNapiObj,
      kOnEnded
    } = require_symbols();
    var AudioNode = require_AudioNode();
    var AudioScheduledSourceNode = class _AudioScheduledSourceNode extends AudioNode {
      #onended = null;
      constructor(context, options) {
        if (typeof options !== "object" || !(kNapiObj in options)) {
          throw new TypeError("Illegal constructor");
        }
        super(context, options);
        this[kNapiObj][kOnEnded] = function(_err, rawEvent) {
          const event = new Event(rawEvent.type);
          propagateEvent(this, event);
        }.bind(this);
      }
      get onended() {
        if (!(this instanceof _AudioScheduledSourceNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioScheduledSourceNode'");
        }
        return this.#onended;
      }
      set onended(value) {
        if (!(this instanceof _AudioScheduledSourceNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioScheduledSourceNode'");
        }
        if (isFunction(value) || value === null) {
          this.#onended = value;
        }
      }
      start(when = 0) {
        if (!(this instanceof _AudioScheduledSourceNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioScheduledSourceNode'");
        }
        when = conversions["double"](when, {
          context: `Failed to execute 'start' on 'AudioScheduledSourceNode': Parameter 1`
        });
        try {
          return this[kNapiObj].start(when);
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      stop(when = 0) {
        if (!(this instanceof _AudioScheduledSourceNode)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioScheduledSourceNode'");
        }
        when = conversions["double"](when, {
          context: `Failed to execute 'stop' on 'AudioScheduledSourceNode': Parameter 1`
        });
        try {
          return this[kNapiObj].stop(when);
        } catch (err) {
          throwSanitizedError(err);
        }
      }
    };
    Object.defineProperties(AudioScheduledSourceNode, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioScheduledSourceNode.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioScheduledSourceNode"
      },
      onended: kEnumerableProperty,
      start: kEnumerableProperty,
      stop: kEnumerableProperty
    });
    module2.exports = AudioScheduledSourceNode;
  }
});

// package/js/AudioBufferSourceNode.js
var require_AudioBufferSourceNode = __commonJS({
  "package/js/AudioBufferSourceNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioScheduledSourceNode = require_AudioScheduledSourceNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class AudioBufferSourceNode extends AudioScheduledSourceNode {
        #playbackRate = null;
        #detune = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'AudioBufferSourceNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'AudioBufferSourceNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'AudioBufferSourceNode': argument 2 is not of type 'AudioBufferSourceOptions'");
          }
          if (options && options.buffer !== void 0) {
            if (options.buffer !== null) {
              if (!(options.buffer instanceof jsExport2.AudioBuffer)) {
                throw new TypeError("Failed to construct 'AudioBufferSourceNode': Failed to read the 'buffer' property from AudioBufferSourceOptions: The provided value cannot be converted to 'AudioBuffer'");
              }
              parsedOptions.buffer = options.buffer[kNapiObj];
            } else {
              parsedOptions.buffer = null;
            }
          } else {
            parsedOptions.buffer = null;
          }
          if (options && options.detune !== void 0) {
            parsedOptions.detune = conversions["float"](options.detune, {
              context: `Failed to construct 'AudioBufferSourceNode': Failed to read the 'detune' property from AudioBufferSourceOptions: The provided value (${options.detune}})`
            });
          } else {
            parsedOptions.detune = 0;
          }
          if (options && options.loop !== void 0) {
            parsedOptions.loop = conversions["boolean"](options.loop, {
              context: `Failed to construct 'AudioBufferSourceNode': Failed to read the 'loop' property from AudioBufferSourceOptions: The provided value (${options.loop}})`
            });
          } else {
            parsedOptions.loop = false;
          }
          if (options && options.loopEnd !== void 0) {
            parsedOptions.loopEnd = conversions["double"](options.loopEnd, {
              context: `Failed to construct 'AudioBufferSourceNode': Failed to read the 'loopEnd' property from AudioBufferSourceOptions: The provided value (${options.loopEnd}})`
            });
          } else {
            parsedOptions.loopEnd = 0;
          }
          if (options && options.loopStart !== void 0) {
            parsedOptions.loopStart = conversions["double"](options.loopStart, {
              context: `Failed to construct 'AudioBufferSourceNode': Failed to read the 'loopStart' property from AudioBufferSourceOptions: The provided value (${options.loopStart}})`
            });
          } else {
            parsedOptions.loopStart = 0;
          }
          if (options && options.playbackRate !== void 0) {
            parsedOptions.playbackRate = conversions["float"](options.playbackRate, {
              context: `Failed to construct 'AudioBufferSourceNode': Failed to read the 'playbackRate' property from AudioBufferSourceOptions: The provided value (${options.playbackRate}})`
            });
          } else {
            parsedOptions.playbackRate = 1;
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.AudioBufferSourceNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          Object.defineProperty(this, kAudioBuffer, {
            __proto__: null,
            enumerable: false,
            writable: true,
            value: null
          });
          if (options && options.buffer !== void 0) {
            this[kAudioBuffer] = options.buffer;
          }
          this.#playbackRate = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].playbackRate
          });
          this.#detune = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].detune
          });
        }
        get playbackRate() {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          return this.#playbackRate;
        }
        get detune() {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          return this.#detune;
        }
        get buffer() {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          return this[kAudioBuffer];
        }
        set buffer(value) {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          if (value === null) {
            console.warn("Setting the 'buffer' property on 'AudioBufferSourceNode' to 'null' is not supported yet");
            return;
          } else if (!(value instanceof jsExport2.AudioBuffer)) {
            throw new TypeError("Failed to set the 'buffer' property on 'AudioBufferSourceNode': Failed to convert value to 'AudioBuffer'");
          }
          try {
            this[kNapiObj].buffer = value[kNapiObj];
          } catch (err) {
            throwSanitizedError(err);
          }
          this[kAudioBuffer] = value;
        }
        get loop() {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          return this[kNapiObj].loop;
        }
        set loop(value) {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          value = conversions["boolean"](value, {
            context: `Failed to set the 'loop' property on 'AudioBufferSourceNode': Value`
          });
          try {
            this[kNapiObj].loop = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get loopStart() {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          return this[kNapiObj].loopStart;
        }
        set loopStart(value) {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'loopStart' property on 'AudioBufferSourceNode': Value`
          });
          try {
            this[kNapiObj].loopStart = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get loopEnd() {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          return this[kNapiObj].loopEnd;
        }
        set loopEnd(value) {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'loopEnd' property on 'AudioBufferSourceNode': Value`
          });
          try {
            this[kNapiObj].loopEnd = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        start(when = 0, offset = null, duration = null) {
          if (!(this instanceof AudioBufferSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioBufferSourceNode'");
          }
          if (when !== 0) {
            when = conversions["double"](when, {
              context: `Failed to execute 'start' on 'AudioBufferSourceNode': Parameter 1`
            });
          }
          if (offset !== null) {
            offset = conversions["double"](offset, {
              context: `Failed to execute 'start' on 'AudioBufferSourceNode': Parameter 2`
            });
          }
          if (duration !== null) {
            duration = conversions["double"](duration, {
              context: `Failed to execute 'start' on 'AudioBufferSourceNode': Parameter 3`
            });
          }
          try {
            return this[kNapiObj].start(when, offset, duration);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(AudioBufferSourceNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(AudioBufferSourceNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "AudioBufferSourceNode"
        },
        playbackRate: kEnumerableProperty,
        detune: kEnumerableProperty,
        buffer: kEnumerableProperty,
        loop: kEnumerableProperty,
        loopStart: kEnumerableProperty,
        loopEnd: kEnumerableProperty,
        start: kEnumerableProperty
      });
      return AudioBufferSourceNode;
    };
  }
});

// package/js/BiquadFilterNode.js
var require_BiquadFilterNode = __commonJS({
  "package/js/BiquadFilterNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class BiquadFilterNode extends AudioNode {
        #frequency = null;
        #detune = null;
        #Q = null;
        #gain = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'BiquadFilterNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'BiquadFilterNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'BiquadFilterNode': argument 2 is not of type 'BiquadFilterOptions'");
          }
          if (options && options.type !== void 0) {
            if (!["lowpass", "highpass", "bandpass", "lowshelf", "highshelf", "peaking", "notch", "allpass"].includes(options.type)) {
              throw new TypeError(`Failed to construct 'BiquadFilterNode': Failed to read the 'type' property from BiquadFilterOptions: The provided value '${options.type}' is not a valid enum value of type BiquadFilterType`);
            }
            parsedOptions.type = conversions["DOMString"](options.type, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'type' property from BiquadFilterOptions: The provided value '${options.type}'`
            });
          } else {
            parsedOptions.type = "lowpass";
          }
          if (options && options.Q !== void 0) {
            parsedOptions.Q = conversions["float"](options.Q, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'Q' property from BiquadFilterOptions: The provided value (${options.Q}})`
            });
          } else {
            parsedOptions.Q = 1;
          }
          if (options && options.detune !== void 0) {
            parsedOptions.detune = conversions["float"](options.detune, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'detune' property from BiquadFilterOptions: The provided value (${options.detune}})`
            });
          } else {
            parsedOptions.detune = 0;
          }
          if (options && options.frequency !== void 0) {
            parsedOptions.frequency = conversions["float"](options.frequency, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'frequency' property from BiquadFilterOptions: The provided value (${options.frequency}})`
            });
          } else {
            parsedOptions.frequency = 350;
          }
          if (options && options.gain !== void 0) {
            parsedOptions.gain = conversions["float"](options.gain, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'gain' property from BiquadFilterOptions: The provided value (${options.gain}})`
            });
          } else {
            parsedOptions.gain = 0;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'channelCount' property from BiquadFilterOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'channelCount' property from BiquadFilterOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'BiquadFilterNode': Failed to read the 'channelInterpretation' property from BiquadFilterOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.BiquadFilterNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#frequency = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].frequency
          });
          this.#detune = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].detune
          });
          this.#Q = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].Q
          });
          this.#gain = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].gain
          });
        }
        get frequency() {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          return this.#frequency;
        }
        get detune() {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          return this.#detune;
        }
        get Q() {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          return this.#Q;
        }
        get gain() {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          return this.#gain;
        }
        get type() {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          return this[kNapiObj].type;
        }
        set type(value) {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          if (!["lowpass", "highpass", "bandpass", "lowshelf", "highshelf", "peaking", "notch", "allpass"].includes(value)) {
            console.warn(`Failed to set the 'type' property on 'BiquadFilterNode': Value '${value}' is not a valid 'BiquadFilterType' enum value`);
            return;
          }
          try {
            this[kNapiObj].type = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        getFrequencyResponse(frequencyHz, magResponse, phaseResponse) {
          if (!(this instanceof BiquadFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'BiquadFilterNode'");
          }
          if (arguments.length < 3) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'BiquadFilterNode': 3 argument required, but only ${arguments.length} present`);
          }
          if (!(frequencyHz instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'BiquadFilterNode': Parameter 1 is not of type 'Float32Array'`);
          }
          if (!(magResponse instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'BiquadFilterNode': Parameter 2 is not of type 'Float32Array'`);
          }
          if (!(phaseResponse instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'BiquadFilterNode': Parameter 3 is not of type 'Float32Array'`);
          }
          try {
            return this[kNapiObj].getFrequencyResponse(frequencyHz, magResponse, phaseResponse);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(BiquadFilterNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(BiquadFilterNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "BiquadFilterNode"
        },
        frequency: kEnumerableProperty,
        detune: kEnumerableProperty,
        Q: kEnumerableProperty,
        gain: kEnumerableProperty,
        type: kEnumerableProperty,
        getFrequencyResponse: kEnumerableProperty
      });
      return BiquadFilterNode;
    };
  }
});

// package/js/ChannelMergerNode.js
var require_ChannelMergerNode = __commonJS({
  "package/js/ChannelMergerNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class ChannelMergerNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'ChannelMergerNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'ChannelMergerNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'ChannelMergerNode': argument 2 is not of type 'ChannelMergerOptions'");
          }
          if (options && options.numberOfInputs !== void 0) {
            parsedOptions.numberOfInputs = conversions["unsigned long"](options.numberOfInputs, {
              enforceRange: true,
              context: `Failed to construct 'ChannelMergerNode': Failed to read the 'numberOfInputs' property from ChannelMergerOptions: The provided value (${options.numberOfInputs}})`
            });
          } else {
            parsedOptions.numberOfInputs = 6;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'ChannelMergerNode': Failed to read the 'channelCount' property from ChannelMergerOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'ChannelMergerNode': Failed to read the 'channelCount' property from ChannelMergerOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'ChannelMergerNode': Failed to read the 'channelInterpretation' property from ChannelMergerOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.ChannelMergerNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
        }
      }
      Object.defineProperties(ChannelMergerNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(ChannelMergerNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "ChannelMergerNode"
        }
      });
      return ChannelMergerNode;
    };
  }
});

// package/js/ChannelSplitterNode.js
var require_ChannelSplitterNode = __commonJS({
  "package/js/ChannelSplitterNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class ChannelSplitterNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'ChannelSplitterNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'ChannelSplitterNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'ChannelSplitterNode': argument 2 is not of type 'ChannelSplitterOptions'");
          }
          if (options && options.numberOfOutputs !== void 0) {
            parsedOptions.numberOfOutputs = conversions["unsigned long"](options.numberOfOutputs, {
              enforceRange: true,
              context: `Failed to construct 'ChannelSplitterNode': Failed to read the 'numberOfOutputs' property from ChannelSplitterOptions: The provided value (${options.numberOfOutputs}})`
            });
          } else {
            parsedOptions.numberOfOutputs = 6;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'ChannelSplitterNode': Failed to read the 'channelCount' property from ChannelSplitterOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'ChannelSplitterNode': Failed to read the 'channelCount' property from ChannelSplitterOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'ChannelSplitterNode': Failed to read the 'channelInterpretation' property from ChannelSplitterOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.ChannelSplitterNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
        }
      }
      Object.defineProperties(ChannelSplitterNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(ChannelSplitterNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "ChannelSplitterNode"
        }
      });
      return ChannelSplitterNode;
    };
  }
});

// package/js/ConstantSourceNode.js
var require_ConstantSourceNode = __commonJS({
  "package/js/ConstantSourceNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioScheduledSourceNode = require_AudioScheduledSourceNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class ConstantSourceNode extends AudioScheduledSourceNode {
        #offset = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'ConstantSourceNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'ConstantSourceNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'ConstantSourceNode': argument 2 is not of type 'ConstantSourceOptions'");
          }
          if (options && options.offset !== void 0) {
            parsedOptions.offset = conversions["float"](options.offset, {
              context: `Failed to construct 'ConstantSourceNode': Failed to read the 'offset' property from ConstantSourceOptions: The provided value (${options.offset}})`
            });
          } else {
            parsedOptions.offset = 1;
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.ConstantSourceNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#offset = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].offset
          });
        }
        get offset() {
          if (!(this instanceof ConstantSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ConstantSourceNode'");
          }
          return this.#offset;
        }
      }
      Object.defineProperties(ConstantSourceNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(ConstantSourceNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "ConstantSourceNode"
        },
        offset: kEnumerableProperty
      });
      return ConstantSourceNode;
    };
  }
});

// package/js/ConvolverNode.js
var require_ConvolverNode = __commonJS({
  "package/js/ConvolverNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class ConvolverNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'ConvolverNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'ConvolverNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'ConvolverNode': argument 2 is not of type 'ConvolverOptions'");
          }
          if (options && options.buffer !== void 0) {
            if (options.buffer !== null) {
              if (!(options.buffer instanceof jsExport2.AudioBuffer)) {
                throw new TypeError("Failed to construct 'ConvolverNode': Failed to read the 'buffer' property from ConvolverOptions: The provided value cannot be converted to 'AudioBuffer'");
              }
              parsedOptions.buffer = options.buffer[kNapiObj];
            } else {
              parsedOptions.buffer = null;
            }
          } else {
            parsedOptions.buffer = null;
          }
          if (options && options.disableNormalization !== void 0) {
            parsedOptions.disableNormalization = conversions["boolean"](options.disableNormalization, {
              context: `Failed to construct 'ConvolverNode': Failed to read the 'disableNormalization' property from ConvolverOptions: The provided value (${options.disableNormalization}})`
            });
          } else {
            parsedOptions.disableNormalization = false;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'ConvolverNode': Failed to read the 'channelCount' property from ConvolverOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'ConvolverNode': Failed to read the 'channelCount' property from ConvolverOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'ConvolverNode': Failed to read the 'channelInterpretation' property from ConvolverOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.ConvolverNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          Object.defineProperty(this, kAudioBuffer, {
            __proto__: null,
            enumerable: false,
            writable: true,
            value: null
          });
          if (options && options.buffer !== void 0) {
            this[kAudioBuffer] = options.buffer;
          }
        }
        get buffer() {
          if (!(this instanceof ConvolverNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ConvolverNode'");
          }
          return this[kAudioBuffer];
        }
        set buffer(value) {
          if (!(this instanceof ConvolverNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ConvolverNode'");
          }
          if (value === null) {
            console.warn("Setting the 'buffer' property on 'ConvolverNode' to 'null' is not supported yet");
            return;
          } else if (!(value instanceof jsExport2.AudioBuffer)) {
            throw new TypeError("Failed to set the 'buffer' property on 'ConvolverNode': Failed to convert value to 'AudioBuffer'");
          }
          try {
            this[kNapiObj].buffer = value[kNapiObj];
          } catch (err) {
            throwSanitizedError(err);
          }
          this[kAudioBuffer] = value;
        }
        get normalize() {
          if (!(this instanceof ConvolverNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ConvolverNode'");
          }
          return this[kNapiObj].normalize;
        }
        set normalize(value) {
          if (!(this instanceof ConvolverNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'ConvolverNode'");
          }
          value = conversions["boolean"](value, {
            context: `Failed to set the 'normalize' property on 'ConvolverNode': Value`
          });
          try {
            this[kNapiObj].normalize = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(ConvolverNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(ConvolverNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "ConvolverNode"
        },
        buffer: kEnumerableProperty,
        normalize: kEnumerableProperty
      });
      return ConvolverNode;
    };
  }
});

// package/js/DelayNode.js
var require_DelayNode = __commonJS({
  "package/js/DelayNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class DelayNode extends AudioNode {
        #delayTime = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'DelayNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'DelayNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'DelayNode': argument 2 is not of type 'DelayOptions'");
          }
          if (options && options.maxDelayTime !== void 0) {
            parsedOptions.maxDelayTime = conversions["double"](options.maxDelayTime, {
              context: `Failed to construct 'DelayNode': Failed to read the 'maxDelayTime' property from DelayOptions: The provided value (${options.maxDelayTime}})`
            });
          } else {
            parsedOptions.maxDelayTime = 1;
          }
          if (options && options.delayTime !== void 0) {
            parsedOptions.delayTime = conversions["double"](options.delayTime, {
              context: `Failed to construct 'DelayNode': Failed to read the 'delayTime' property from DelayOptions: The provided value (${options.delayTime}})`
            });
          } else {
            parsedOptions.delayTime = 0;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'DelayNode': Failed to read the 'channelCount' property from DelayOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'DelayNode': Failed to read the 'channelCount' property from DelayOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'DelayNode': Failed to read the 'channelInterpretation' property from DelayOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.DelayNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#delayTime = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].delayTime
          });
        }
        get delayTime() {
          if (!(this instanceof DelayNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DelayNode'");
          }
          return this.#delayTime;
        }
      }
      Object.defineProperties(DelayNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(DelayNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "DelayNode"
        },
        delayTime: kEnumerableProperty
      });
      return DelayNode;
    };
  }
});

// package/js/DynamicsCompressorNode.js
var require_DynamicsCompressorNode = __commonJS({
  "package/js/DynamicsCompressorNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class DynamicsCompressorNode extends AudioNode {
        #threshold = null;
        #knee = null;
        #ratio = null;
        #attack = null;
        #release = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'DynamicsCompressorNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'DynamicsCompressorNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'DynamicsCompressorNode': argument 2 is not of type 'DynamicsCompressorOptions'");
          }
          if (options && options.attack !== void 0) {
            parsedOptions.attack = conversions["float"](options.attack, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'attack' property from DynamicsCompressorOptions: The provided value (${options.attack}})`
            });
          } else {
            parsedOptions.attack = 3e-3;
          }
          if (options && options.knee !== void 0) {
            parsedOptions.knee = conversions["float"](options.knee, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'knee' property from DynamicsCompressorOptions: The provided value (${options.knee}})`
            });
          } else {
            parsedOptions.knee = 30;
          }
          if (options && options.ratio !== void 0) {
            parsedOptions.ratio = conversions["float"](options.ratio, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'ratio' property from DynamicsCompressorOptions: The provided value (${options.ratio}})`
            });
          } else {
            parsedOptions.ratio = 12;
          }
          if (options && options.release !== void 0) {
            parsedOptions.release = conversions["float"](options.release, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'release' property from DynamicsCompressorOptions: The provided value (${options.release}})`
            });
          } else {
            parsedOptions.release = 0.25;
          }
          if (options && options.threshold !== void 0) {
            parsedOptions.threshold = conversions["float"](options.threshold, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'threshold' property from DynamicsCompressorOptions: The provided value (${options.threshold}})`
            });
          } else {
            parsedOptions.threshold = -24;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'channelCount' property from DynamicsCompressorOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'channelCount' property from DynamicsCompressorOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'DynamicsCompressorNode': Failed to read the 'channelInterpretation' property from DynamicsCompressorOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.DynamicsCompressorNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#threshold = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].threshold
          });
          this.#knee = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].knee
          });
          this.#ratio = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].ratio
          });
          this.#attack = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].attack
          });
          this.#release = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].release
          });
        }
        get threshold() {
          if (!(this instanceof DynamicsCompressorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DynamicsCompressorNode'");
          }
          return this.#threshold;
        }
        get knee() {
          if (!(this instanceof DynamicsCompressorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DynamicsCompressorNode'");
          }
          return this.#knee;
        }
        get ratio() {
          if (!(this instanceof DynamicsCompressorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DynamicsCompressorNode'");
          }
          return this.#ratio;
        }
        get attack() {
          if (!(this instanceof DynamicsCompressorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DynamicsCompressorNode'");
          }
          return this.#attack;
        }
        get release() {
          if (!(this instanceof DynamicsCompressorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DynamicsCompressorNode'");
          }
          return this.#release;
        }
        get reduction() {
          if (!(this instanceof DynamicsCompressorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'DynamicsCompressorNode'");
          }
          return this[kNapiObj].reduction;
        }
      }
      Object.defineProperties(DynamicsCompressorNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(DynamicsCompressorNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "DynamicsCompressorNode"
        },
        threshold: kEnumerableProperty,
        knee: kEnumerableProperty,
        ratio: kEnumerableProperty,
        attack: kEnumerableProperty,
        release: kEnumerableProperty,
        reduction: kEnumerableProperty
      });
      return DynamicsCompressorNode;
    };
  }
});

// package/js/GainNode.js
var require_GainNode = __commonJS({
  "package/js/GainNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class GainNode extends AudioNode {
        #gain = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'GainNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'GainNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'GainNode': argument 2 is not of type 'GainOptions'");
          }
          if (options && options.gain !== void 0) {
            parsedOptions.gain = conversions["float"](options.gain, {
              context: `Failed to construct 'GainNode': Failed to read the 'gain' property from GainOptions: The provided value (${options.gain}})`
            });
          } else {
            parsedOptions.gain = 1;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'GainNode': Failed to read the 'channelCount' property from GainOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'GainNode': Failed to read the 'channelCount' property from GainOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'GainNode': Failed to read the 'channelInterpretation' property from GainOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.GainNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#gain = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].gain
          });
        }
        get gain() {
          if (!(this instanceof GainNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'GainNode'");
          }
          return this.#gain;
        }
      }
      Object.defineProperties(GainNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(GainNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "GainNode"
        },
        gain: kEnumerableProperty
      });
      return GainNode;
    };
  }
});

// package/js/IIRFilterNode.js
var require_IIRFilterNode = __commonJS({
  "package/js/IIRFilterNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class IIRFilterNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 2) {
            throw new TypeError(`Failed to construct 'IIRFilterNode': 2 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'IIRFilterNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'IIRFilterNode': argument 2 is not of type 'IIRFilterOptions'");
          }
          if (typeof options !== "object" || options && options.feedforward === void 0) {
            throw new TypeError("Failed to construct 'IIRFilterNode': Failed to read the 'feedforward' property from IIRFilterOptions: Required member is undefined");
          }
          if (options && options.feedforward !== void 0) {
            try {
              parsedOptions.feedforward = toSanitizedSequence(options.feedforward, Float64Array);
            } catch (err) {
              throw new TypeError(`Failed to construct 'IIRFilterNode': Failed to read the 'feedforward' property from IIRFilterOptions: The provided value ${err.message}`);
            }
          } else {
            parsedOptions.feedforward = null;
          }
          if (typeof options !== "object" || options && options.feedback === void 0) {
            throw new TypeError("Failed to construct 'IIRFilterNode': Failed to read the 'feedback' property from IIRFilterOptions: Required member is undefined");
          }
          if (options && options.feedback !== void 0) {
            try {
              parsedOptions.feedback = toSanitizedSequence(options.feedback, Float64Array);
            } catch (err) {
              throw new TypeError(`Failed to construct 'IIRFilterNode': Failed to read the 'feedback' property from IIRFilterOptions: The provided value ${err.message}`);
            }
          } else {
            parsedOptions.feedback = null;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'IIRFilterNode': Failed to read the 'channelCount' property from IIRFilterOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'IIRFilterNode': Failed to read the 'channelCount' property from IIRFilterOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'IIRFilterNode': Failed to read the 'channelInterpretation' property from IIRFilterOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.IIRFilterNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
        }
        getFrequencyResponse(frequencyHz, magResponse, phaseResponse) {
          if (!(this instanceof IIRFilterNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'IIRFilterNode'");
          }
          if (arguments.length < 3) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'IIRFilterNode': 3 argument required, but only ${arguments.length} present`);
          }
          if (!(frequencyHz instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'IIRFilterNode': Parameter 1 is not of type 'Float32Array'`);
          }
          if (!(magResponse instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'IIRFilterNode': Parameter 2 is not of type 'Float32Array'`);
          }
          if (!(phaseResponse instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'getFrequencyResponse' on 'IIRFilterNode': Parameter 3 is not of type 'Float32Array'`);
          }
          try {
            return this[kNapiObj].getFrequencyResponse(frequencyHz, magResponse, phaseResponse);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(IIRFilterNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 2
        }
      });
      Object.defineProperties(IIRFilterNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "IIRFilterNode"
        },
        getFrequencyResponse: kEnumerableProperty
      });
      return IIRFilterNode;
    };
  }
});

// package/js/MediaStreamAudioSourceNode.js
var require_MediaStreamAudioSourceNode = __commonJS({
  "package/js/MediaStreamAudioSourceNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class MediaStreamAudioSourceNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 2) {
            throw new TypeError(`Failed to construct 'MediaStreamAudioSourceNode': 2 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.AudioContext)) {
            throw new TypeError(`Failed to construct 'MediaStreamAudioSourceNode': argument 1 is not of type AudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'MediaStreamAudioSourceNode': argument 2 is not of type 'MediaStreamAudioSourceOptions'");
          }
          if (typeof options !== "object" || options && options.mediaStream === void 0) {
            throw new TypeError("Failed to construct 'MediaStreamAudioSourceNode': Failed to read the 'mediaStream' property from MediaStreamAudioSourceOptions: Required member is undefined");
          }
          parsedOptions.mediaStream = options.mediaStream;
          let napiObj;
          try {
            napiObj = new nativeBinding2.MediaStreamAudioSourceNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
        }
        get mediaStream() {
          if (!(this instanceof MediaStreamAudioSourceNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'MediaStreamAudioSourceNode'");
          }
          return this[kNapiObj].mediaStream;
        }
      }
      Object.defineProperties(MediaStreamAudioSourceNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 2
        }
      });
      Object.defineProperties(MediaStreamAudioSourceNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "MediaStreamAudioSourceNode"
        },
        mediaStream: kEnumerableProperty
      });
      return MediaStreamAudioSourceNode;
    };
  }
});

// package/js/OscillatorNode.js
var require_OscillatorNode = __commonJS({
  "package/js/OscillatorNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioScheduledSourceNode = require_AudioScheduledSourceNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class OscillatorNode extends AudioScheduledSourceNode {
        #frequency = null;
        #detune = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'OscillatorNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'OscillatorNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'OscillatorNode': argument 2 is not of type 'OscillatorOptions'");
          }
          if (options && options.type !== void 0) {
            if (!["sine", "square", "sawtooth", "triangle", "custom"].includes(options.type)) {
              throw new TypeError(`Failed to construct 'OscillatorNode': Failed to read the 'type' property from OscillatorOptions: The provided value '${options.type}' is not a valid enum value of type OscillatorType`);
            }
            parsedOptions.type = conversions["DOMString"](options.type, {
              context: `Failed to construct 'OscillatorNode': Failed to read the 'type' property from OscillatorOptions: The provided value '${options.type}'`
            });
          } else {
            parsedOptions.type = "sine";
          }
          if (options && options.frequency !== void 0) {
            parsedOptions.frequency = conversions["float"](options.frequency, {
              context: `Failed to construct 'OscillatorNode': Failed to read the 'frequency' property from OscillatorOptions: The provided value (${options.frequency}})`
            });
          } else {
            parsedOptions.frequency = 440;
          }
          if (options && options.detune !== void 0) {
            parsedOptions.detune = conversions["float"](options.detune, {
              context: `Failed to construct 'OscillatorNode': Failed to read the 'detune' property from OscillatorOptions: The provided value (${options.detune}})`
            });
          } else {
            parsedOptions.detune = 0;
          }
          if (options && options.periodicWave !== void 0) {
            if (!(options.periodicWave instanceof jsExport2.PeriodicWave)) {
              throw new TypeError(`Failed to construct 'OscillatorNode': Failed to read the 'periodicWave' property from OscillatorOptions: The provided value '${options.periodicWave}' is not an instance of PeriodicWave`);
            }
            parsedOptions.periodicWave = options.periodicWave[kNapiObj];
          } else {
            parsedOptions.periodicWave = null;
          }
          if (parsedOptions.type === "custom" && parsedOptions.periodicWave === null) {
            throw new DOMException("Failed to construct 'OscillatorNode': A PeriodicWave must be specified if the type is set to 'custom'", "InvalidStateError");
          }
          if (parsedOptions.periodicWave !== null) {
            parsedOptions.type = "custom";
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'OscillatorNode': Failed to read the 'channelCount' property from OscillatorOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'OscillatorNode': Failed to read the 'channelCount' property from OscillatorOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'OscillatorNode': Failed to read the 'channelInterpretation' property from OscillatorOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.OscillatorNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#frequency = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].frequency
          });
          this.#detune = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].detune
          });
        }
        get frequency() {
          if (!(this instanceof OscillatorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'OscillatorNode'");
          }
          return this.#frequency;
        }
        get detune() {
          if (!(this instanceof OscillatorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'OscillatorNode'");
          }
          return this.#detune;
        }
        get type() {
          if (!(this instanceof OscillatorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'OscillatorNode'");
          }
          return this[kNapiObj].type;
        }
        set type(value) {
          if (!(this instanceof OscillatorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'OscillatorNode'");
          }
          if (!["sine", "square", "sawtooth", "triangle", "custom"].includes(value)) {
            console.warn(`Failed to set the 'type' property on 'OscillatorNode': Value '${value}' is not a valid 'OscillatorType' enum value`);
            return;
          }
          try {
            this[kNapiObj].type = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        setPeriodicWave(periodicWave) {
          if (!(this instanceof OscillatorNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'OscillatorNode'");
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'setPeriodicWave' on 'OscillatorNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(periodicWave instanceof jsExport2.PeriodicWave)) {
            throw new TypeError(`Failed to execute 'setPeriodicWave' on 'OscillatorNode': Parameter 1 is not of type 'PeriodicWave'`);
          }
          periodicWave = periodicWave[kNapiObj];
          try {
            return this[kNapiObj].setPeriodicWave(periodicWave);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(OscillatorNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(OscillatorNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "OscillatorNode"
        },
        frequency: kEnumerableProperty,
        detune: kEnumerableProperty,
        type: kEnumerableProperty,
        setPeriodicWave: kEnumerableProperty
      });
      return OscillatorNode;
    };
  }
});

// package/js/PannerNode.js
var require_PannerNode = __commonJS({
  "package/js/PannerNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class PannerNode extends AudioNode {
        #positionX = null;
        #positionY = null;
        #positionZ = null;
        #orientationX = null;
        #orientationY = null;
        #orientationZ = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'PannerNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'PannerNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'PannerNode': argument 2 is not of type 'PannerOptions'");
          }
          if (options && options.panningModel !== void 0) {
            if (!["equalpower", "HRTF"].includes(options.panningModel)) {
              throw new TypeError(`Failed to construct 'PannerNode': Failed to read the 'panningModel' property from PannerOptions: The provided value '${options.panningModel}' is not a valid enum value of type PanningModelType`);
            }
            parsedOptions.panningModel = conversions["DOMString"](options.panningModel, {
              context: `Failed to construct 'PannerNode': Failed to read the 'panningModel' property from PannerOptions: The provided value '${options.panningModel}'`
            });
          } else {
            parsedOptions.panningModel = "equalpower";
          }
          if (options && options.distanceModel !== void 0) {
            if (!["linear", "inverse", "exponential"].includes(options.distanceModel)) {
              throw new TypeError(`Failed to construct 'PannerNode': Failed to read the 'distanceModel' property from PannerOptions: The provided value '${options.distanceModel}' is not a valid enum value of type DistanceModelType`);
            }
            parsedOptions.distanceModel = conversions["DOMString"](options.distanceModel, {
              context: `Failed to construct 'PannerNode': Failed to read the 'distanceModel' property from PannerOptions: The provided value '${options.distanceModel}'`
            });
          } else {
            parsedOptions.distanceModel = "inverse";
          }
          if (options && options.positionX !== void 0) {
            parsedOptions.positionX = conversions["float"](options.positionX, {
              context: `Failed to construct 'PannerNode': Failed to read the 'positionX' property from PannerOptions: The provided value (${options.positionX}})`
            });
          } else {
            parsedOptions.positionX = 0;
          }
          if (options && options.positionY !== void 0) {
            parsedOptions.positionY = conversions["float"](options.positionY, {
              context: `Failed to construct 'PannerNode': Failed to read the 'positionY' property from PannerOptions: The provided value (${options.positionY}})`
            });
          } else {
            parsedOptions.positionY = 0;
          }
          if (options && options.positionZ !== void 0) {
            parsedOptions.positionZ = conversions["float"](options.positionZ, {
              context: `Failed to construct 'PannerNode': Failed to read the 'positionZ' property from PannerOptions: The provided value (${options.positionZ}})`
            });
          } else {
            parsedOptions.positionZ = 0;
          }
          if (options && options.orientationX !== void 0) {
            parsedOptions.orientationX = conversions["float"](options.orientationX, {
              context: `Failed to construct 'PannerNode': Failed to read the 'orientationX' property from PannerOptions: The provided value (${options.orientationX}})`
            });
          } else {
            parsedOptions.orientationX = 1;
          }
          if (options && options.orientationY !== void 0) {
            parsedOptions.orientationY = conversions["float"](options.orientationY, {
              context: `Failed to construct 'PannerNode': Failed to read the 'orientationY' property from PannerOptions: The provided value (${options.orientationY}})`
            });
          } else {
            parsedOptions.orientationY = 0;
          }
          if (options && options.orientationZ !== void 0) {
            parsedOptions.orientationZ = conversions["float"](options.orientationZ, {
              context: `Failed to construct 'PannerNode': Failed to read the 'orientationZ' property from PannerOptions: The provided value (${options.orientationZ}})`
            });
          } else {
            parsedOptions.orientationZ = 0;
          }
          if (options && options.refDistance !== void 0) {
            parsedOptions.refDistance = conversions["double"](options.refDistance, {
              context: `Failed to construct 'PannerNode': Failed to read the 'refDistance' property from PannerOptions: The provided value (${options.refDistance}})`
            });
          } else {
            parsedOptions.refDistance = 1;
          }
          if (options && options.maxDistance !== void 0) {
            parsedOptions.maxDistance = conversions["double"](options.maxDistance, {
              context: `Failed to construct 'PannerNode': Failed to read the 'maxDistance' property from PannerOptions: The provided value (${options.maxDistance}})`
            });
          } else {
            parsedOptions.maxDistance = 1e4;
          }
          if (options && options.rolloffFactor !== void 0) {
            parsedOptions.rolloffFactor = conversions["double"](options.rolloffFactor, {
              context: `Failed to construct 'PannerNode': Failed to read the 'rolloffFactor' property from PannerOptions: The provided value (${options.rolloffFactor}})`
            });
          } else {
            parsedOptions.rolloffFactor = 1;
          }
          if (options && options.coneInnerAngle !== void 0) {
            parsedOptions.coneInnerAngle = conversions["double"](options.coneInnerAngle, {
              context: `Failed to construct 'PannerNode': Failed to read the 'coneInnerAngle' property from PannerOptions: The provided value (${options.coneInnerAngle}})`
            });
          } else {
            parsedOptions.coneInnerAngle = 360;
          }
          if (options && options.coneOuterAngle !== void 0) {
            parsedOptions.coneOuterAngle = conversions["double"](options.coneOuterAngle, {
              context: `Failed to construct 'PannerNode': Failed to read the 'coneOuterAngle' property from PannerOptions: The provided value (${options.coneOuterAngle}})`
            });
          } else {
            parsedOptions.coneOuterAngle = 360;
          }
          if (options && options.coneOuterGain !== void 0) {
            parsedOptions.coneOuterGain = conversions["double"](options.coneOuterGain, {
              context: `Failed to construct 'PannerNode': Failed to read the 'coneOuterGain' property from PannerOptions: The provided value (${options.coneOuterGain}})`
            });
          } else {
            parsedOptions.coneOuterGain = 0;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'PannerNode': Failed to read the 'channelCount' property from PannerOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'PannerNode': Failed to read the 'channelCount' property from PannerOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'PannerNode': Failed to read the 'channelInterpretation' property from PannerOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.PannerNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#positionX = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].positionX
          });
          this.#positionY = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].positionY
          });
          this.#positionZ = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].positionZ
          });
          this.#orientationX = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].orientationX
          });
          this.#orientationY = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].orientationY
          });
          this.#orientationZ = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].orientationZ
          });
        }
        get positionX() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this.#positionX;
        }
        get positionY() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this.#positionY;
        }
        get positionZ() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this.#positionZ;
        }
        get orientationX() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this.#orientationX;
        }
        get orientationY() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this.#orientationY;
        }
        get orientationZ() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this.#orientationZ;
        }
        get panningModel() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].panningModel;
        }
        set panningModel(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          if (!["equalpower", "HRTF"].includes(value)) {
            console.warn(`Failed to set the 'panningModel' property on 'PannerNode': Value '${value}' is not a valid 'PanningModelType' enum value`);
            return;
          }
          try {
            this[kNapiObj].panningModel = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get distanceModel() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].distanceModel;
        }
        set distanceModel(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          if (!["linear", "inverse", "exponential"].includes(value)) {
            console.warn(`Failed to set the 'distanceModel' property on 'PannerNode': Value '${value}' is not a valid 'DistanceModelType' enum value`);
            return;
          }
          try {
            this[kNapiObj].distanceModel = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get refDistance() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].refDistance;
        }
        set refDistance(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'refDistance' property on 'PannerNode': Value`
          });
          try {
            this[kNapiObj].refDistance = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get maxDistance() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].maxDistance;
        }
        set maxDistance(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'maxDistance' property on 'PannerNode': Value`
          });
          try {
            this[kNapiObj].maxDistance = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get rolloffFactor() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].rolloffFactor;
        }
        set rolloffFactor(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'rolloffFactor' property on 'PannerNode': Value`
          });
          try {
            this[kNapiObj].rolloffFactor = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get coneInnerAngle() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].coneInnerAngle;
        }
        set coneInnerAngle(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'coneInnerAngle' property on 'PannerNode': Value`
          });
          try {
            this[kNapiObj].coneInnerAngle = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get coneOuterAngle() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].coneOuterAngle;
        }
        set coneOuterAngle(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'coneOuterAngle' property on 'PannerNode': Value`
          });
          try {
            this[kNapiObj].coneOuterAngle = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get coneOuterGain() {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          return this[kNapiObj].coneOuterGain;
        }
        set coneOuterGain(value) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          value = conversions["double"](value, {
            context: `Failed to set the 'coneOuterGain' property on 'PannerNode': Value`
          });
          try {
            this[kNapiObj].coneOuterGain = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        setPosition(x, y, z) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          if (arguments.length < 3) {
            throw new TypeError(`Failed to execute 'setPosition' on 'PannerNode': 3 argument required, but only ${arguments.length} present`);
          }
          x = conversions["float"](x, {
            context: `Failed to execute 'setPosition' on 'PannerNode': Parameter 1`
          });
          y = conversions["float"](y, {
            context: `Failed to execute 'setPosition' on 'PannerNode': Parameter 2`
          });
          z = conversions["float"](z, {
            context: `Failed to execute 'setPosition' on 'PannerNode': Parameter 3`
          });
          try {
            return this[kNapiObj].setPosition(x, y, z);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        setOrientation(x, y, z) {
          if (!(this instanceof PannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'PannerNode'");
          }
          if (arguments.length < 3) {
            throw new TypeError(`Failed to execute 'setOrientation' on 'PannerNode': 3 argument required, but only ${arguments.length} present`);
          }
          x = conversions["float"](x, {
            context: `Failed to execute 'setOrientation' on 'PannerNode': Parameter 1`
          });
          y = conversions["float"](y, {
            context: `Failed to execute 'setOrientation' on 'PannerNode': Parameter 2`
          });
          z = conversions["float"](z, {
            context: `Failed to execute 'setOrientation' on 'PannerNode': Parameter 3`
          });
          try {
            return this[kNapiObj].setOrientation(x, y, z);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(PannerNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(PannerNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "PannerNode"
        },
        positionX: kEnumerableProperty,
        positionY: kEnumerableProperty,
        positionZ: kEnumerableProperty,
        orientationX: kEnumerableProperty,
        orientationY: kEnumerableProperty,
        orientationZ: kEnumerableProperty,
        panningModel: kEnumerableProperty,
        distanceModel: kEnumerableProperty,
        refDistance: kEnumerableProperty,
        maxDistance: kEnumerableProperty,
        rolloffFactor: kEnumerableProperty,
        coneInnerAngle: kEnumerableProperty,
        coneOuterAngle: kEnumerableProperty,
        coneOuterGain: kEnumerableProperty,
        setPosition: kEnumerableProperty,
        setOrientation: kEnumerableProperty
      });
      return PannerNode;
    };
  }
});

// package/js/StereoPannerNode.js
var require_StereoPannerNode = __commonJS({
  "package/js/StereoPannerNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class StereoPannerNode extends AudioNode {
        #pan = null;
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'StereoPannerNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'StereoPannerNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'StereoPannerNode': argument 2 is not of type 'StereoPannerOptions'");
          }
          if (options && options.pan !== void 0) {
            parsedOptions.pan = conversions["float"](options.pan, {
              context: `Failed to construct 'StereoPannerNode': Failed to read the 'pan' property from StereoPannerOptions: The provided value (${options.pan}})`
            });
          } else {
            parsedOptions.pan = 0;
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'StereoPannerNode': Failed to read the 'channelCount' property from StereoPannerOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'StereoPannerNode': Failed to read the 'channelCount' property from StereoPannerOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'StereoPannerNode': Failed to read the 'channelInterpretation' property from StereoPannerOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.StereoPannerNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
          this.#pan = new jsExport2.AudioParam({
            [kNapiObj]: this[kNapiObj].pan
          });
        }
        get pan() {
          if (!(this instanceof StereoPannerNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'StereoPannerNode'");
          }
          return this.#pan;
        }
      }
      Object.defineProperties(StereoPannerNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(StereoPannerNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "StereoPannerNode"
        },
        pan: kEnumerableProperty
      });
      return StereoPannerNode;
    };
  }
});

// package/js/WaveShaperNode.js
var require_WaveShaperNode = __commonJS({
  "package/js/WaveShaperNode.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      toSanitizedSequence
    } = require_cast();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kNapiObj,
      kAudioBuffer
    } = require_symbols();
    var AudioNode = require_AudioNode();
    module2.exports = (jsExport2, nativeBinding2) => {
      class WaveShaperNode extends AudioNode {
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'WaveShaperNode': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'WaveShaperNode': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && typeof options !== "object") {
            throw new TypeError("Failed to construct 'WaveShaperNode': argument 2 is not of type 'WaveShaperOptions'");
          }
          if (options && options.curve !== void 0) {
            try {
              parsedOptions.curve = toSanitizedSequence(options.curve, Float32Array);
            } catch (err) {
              throw new TypeError(`Failed to construct 'WaveShaperNode': Failed to read the 'curve' property from WaveShaperOptions: The provided value ${err.message}`);
            }
          } else {
            parsedOptions.curve = null;
          }
          if (options && options.oversample !== void 0) {
            if (!["none", "2x", "4x"].includes(options.oversample)) {
              throw new TypeError(`Failed to construct 'WaveShaperNode': Failed to read the 'oversample' property from WaveShaperOptions: The provided value '${options.oversample}' is not a valid enum value of type OverSampleType`);
            }
            parsedOptions.oversample = conversions["DOMString"](options.oversample, {
              context: `Failed to construct 'WaveShaperNode': Failed to read the 'oversample' property from WaveShaperOptions: The provided value '${options.oversample}'`
            });
          } else {
            parsedOptions.oversample = "none";
          }
          if (options && options.channelCount !== void 0) {
            parsedOptions.channelCount = conversions["unsigned long"](options.channelCount, {
              enforceRange: true,
              context: `Failed to construct 'WaveShaperNode': Failed to read the 'channelCount' property from WaveShaperOptions: The provided value '${options.channelCount}'`
            });
          }
          if (options && options.channelCountMode !== void 0) {
            parsedOptions.channelCountMode = conversions["DOMString"](options.channelCountMode, {
              context: `Failed to construct 'WaveShaperNode': Failed to read the 'channelCount' property from WaveShaperOptions: The provided value '${options.channelCountMode}'`
            });
          }
          if (options && options.channelInterpretation !== void 0) {
            parsedOptions.channelInterpretation = conversions["DOMString"](options.channelInterpretation, {
              context: `Failed to construct 'WaveShaperNode': Failed to read the 'channelInterpretation' property from WaveShaperOptions: The provided value '${options.channelInterpretation}'`
            });
          }
          let napiObj;
          try {
            napiObj = new nativeBinding2.WaveShaperNode(context[kNapiObj], parsedOptions);
          } catch (err) {
            throwSanitizedError(err);
          }
          super(context, {
            [kNapiObj]: napiObj
          });
        }
        get curve() {
          if (!(this instanceof WaveShaperNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'WaveShaperNode'");
          }
          return this[kNapiObj].curve;
        }
        set curve(value) {
          if (!(this instanceof WaveShaperNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'WaveShaperNode'");
          }
          if (value === null) {
            console.warn("Setting the 'curve' property on 'WaveShaperNode' to 'null' is not supported yet");
            return;
          } else if (!(value instanceof Float32Array)) {
            throw new TypeError("Failed to set the 'curve' property on 'WaveShaperNode': Value is not a valid 'Float32Array' value");
          }
          try {
            this[kNapiObj].curve = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        get oversample() {
          if (!(this instanceof WaveShaperNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'WaveShaperNode'");
          }
          return this[kNapiObj].oversample;
        }
        set oversample(value) {
          if (!(this instanceof WaveShaperNode)) {
            throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'WaveShaperNode'");
          }
          if (!["none", "2x", "4x"].includes(value)) {
            console.warn(`Failed to set the 'oversample' property on 'WaveShaperNode': Value '${value}' is not a valid 'OverSampleType' enum value`);
            return;
          }
          try {
            this[kNapiObj].oversample = value;
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(WaveShaperNode, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(WaveShaperNode.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "WaveShaperNode"
        },
        curve: kEnumerableProperty,
        oversample: kEnumerableProperty
      });
      return WaveShaperNode;
    };
  }
});

// package/js/AudioDestinationNode.js
var require_AudioDestinationNode = __commonJS({
  "package/js/AudioDestinationNode.js"(exports2, module2) {
    var { kNapiObj } = require_symbols();
    var { kEnumerableProperty } = require_utils();
    var AudioNode = require_AudioNode();
    var AudioDestinationNode = class _AudioDestinationNode extends AudioNode {
      constructor(context, options) {
        if (typeof options !== "object" || !(kNapiObj in options) || options[kNapiObj]["Symbol.toStringTag"] !== "AudioDestinationNode") {
          throw new TypeError("Illegal constructor");
        }
        super(context, {
          [kNapiObj]: options[kNapiObj]
        });
      }
      get maxChannelCount() {
        if (!(this instanceof _AudioDestinationNode)) {
          throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioDestinationNode'`);
        }
        return this[kNapiObj].maxChannelCount;
      }
    };
    Object.defineProperties(AudioDestinationNode, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioDestinationNode.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioDestinationNode"
      },
      maxChannelCount: kEnumerableProperty
    });
    module2.exports = AudioDestinationNode;
  }
});

// package/js/AudioListener.js
var require_AudioListener = __commonJS({
  "package/js/AudioListener.js"(exports2, module2) {
    var conversions = require_lib();
    var { throwSanitizedError } = require_errors();
    var { kEnumerableProperty, kHiddenProperty } = require_utils();
    var { kNapiObj } = require_symbols();
    var AudioParam = require_AudioParam();
    var AudioListener = class _AudioListener {
      #positionX = null;
      #positionY = null;
      #positionZ = null;
      #forwardX = null;
      #forwardY = null;
      #forwardZ = null;
      #upX = null;
      #upY = null;
      #upZ = null;
      constructor(options) {
        if (typeof options !== "object" || !(kNapiObj in options) || options[kNapiObj]["Symbol.toStringTag"] !== "AudioListener") {
          throw new TypeError("Illegal constructor");
        }
        Object.defineProperty(this, kNapiObj, {
          value: options[kNapiObj],
          ...kHiddenProperty
        });
        this.#positionX = new AudioParam({ [kNapiObj]: this[kNapiObj].positionX });
        this.#positionY = new AudioParam({ [kNapiObj]: this[kNapiObj].positionY });
        this.#positionZ = new AudioParam({ [kNapiObj]: this[kNapiObj].positionZ });
        this.#forwardX = new AudioParam({ [kNapiObj]: this[kNapiObj].forwardX });
        this.#forwardY = new AudioParam({ [kNapiObj]: this[kNapiObj].forwardY });
        this.#forwardZ = new AudioParam({ [kNapiObj]: this[kNapiObj].forwardZ });
        this.#upX = new AudioParam({ [kNapiObj]: this[kNapiObj].upX });
        this.#upY = new AudioParam({ [kNapiObj]: this[kNapiObj].upY });
        this.#upZ = new AudioParam({ [kNapiObj]: this[kNapiObj].upZ });
      }
      get positionX() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#positionX;
      }
      get positionY() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#positionY;
      }
      get positionZ() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#positionZ;
      }
      get forwardX() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#forwardX;
      }
      get forwardY() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#forwardY;
      }
      get forwardZ() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#forwardZ;
      }
      get upX() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#upX;
      }
      get upY() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#upY;
      }
      get upZ() {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        return this.#upZ;
      }
      setPosition(x, y, z) {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        if (arguments.length < 3) {
          throw new TypeError(`Failed to execute 'setPosition' on 'AudioListener': 3 arguments required, but only 0 present.`);
        }
        x = conversions["float"](x, {
          context: `Failed to execute 'setPosition' on 'AudioListener': The provided float value`
        });
        y = conversions["float"](y, {
          context: `Failed to execute 'setPosition' on 'AudioListener': The provided float value`
        });
        z = conversions["float"](z, {
          context: `Failed to execute 'setPosition' on 'AudioListener': The provided float value`
        });
        try {
          this[kNapiObj].setPosition(x, y, z);
        } catch (err) {
          throwSanitizedError(err);
        }
      }
      setOrientation(x, y, z, xUp, yUp, zUp) {
        if (!(this instanceof _AudioListener)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioListener'");
        }
        if (arguments.length < 6) {
          throw new TypeError(`Failed to execute 'setOrientation' on 'AudioListener': 6 arguments required, but only 0 present.`);
        }
        x = conversions["float"](x, {
          context: `Failed to execute 'setOrientation' on 'AudioListener': The provided float value`
        });
        y = conversions["float"](y, {
          context: `Failed to execute 'setOrientation' on 'AudioListener': The provided float value`
        });
        z = conversions["float"](z, {
          context: `Failed to execute 'setOrientation' on 'AudioListener': The provided float value`
        });
        xUp = conversions["float"](xUp, {
          context: `Failed to execute 'setOrientation' on 'AudioListener': The provided float value`
        });
        yUp = conversions["float"](yUp, {
          context: `Failed to execute 'setOrientation' on 'AudioListener': The provided float value`
        });
        zUp = conversions["float"](zUp, {
          context: `Failed to execute 'setOrientation' on 'AudioListener': The provided float value`
        });
        try {
          this[kNapiObj].setOrientation(x, y, z, xUp, yUp, zUp);
        } catch (err) {
          throwSanitizedError(err);
        }
      }
    };
    Object.defineProperties(AudioListener, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioListener.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioListener"
      },
      positionX: kEnumerableProperty,
      positionY: kEnumerableProperty,
      positionZ: kEnumerableProperty,
      forwardX: kEnumerableProperty,
      forwardY: kEnumerableProperty,
      forwardZ: kEnumerableProperty,
      upX: kEnumerableProperty,
      upY: kEnumerableProperty,
      upZ: kEnumerableProperty,
      setPosition: kEnumerableProperty,
      setOrientation: kEnumerableProperty
    });
    module2.exports = AudioListener;
  }
});

// package/js/AudioRenderCapacity.js
var require_AudioRenderCapacity = __commonJS({
  "package/js/AudioRenderCapacity.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      kNapiObj,
      kOnUpdate
    } = require_symbols();
    var {
      isFunction,
      kEnumerableProperty
    } = require_utils();
    var {
      propagateEvent
    } = require_events();
    var {
      AudioRenderCapacityEvent
    } = require_Events();
    var AudioRenderCapacity = class _AudioRenderCapacity extends EventTarget {
      #onupdate = null;
      constructor(options) {
        if (typeof options !== "object" || !(kNapiObj in options) || options[kNapiObj]["Symbol.toStringTag"] !== "AudioRenderCapacity") {
          throw new TypeError("Illegal constructor");
        }
        super();
        this[kNapiObj] = options[kNapiObj];
        this[kNapiObj][kOnUpdate] = function(err, rawEvent) {
          const event = new AudioRenderCapacityEvent("update", rawEvent);
          propagateEvent(this, event);
        }.bind(this);
        this[kNapiObj].listen_to_events();
      }
      get onupdate() {
        if (!(this instanceof _AudioRenderCapacity)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioRenderCapacity'");
        }
        return this.#onupdate;
      }
      set onupdate(value) {
        if (!(this instanceof _AudioRenderCapacity)) {
          throw new TypeError("Invalid Invocation: Value of 'this' must be of type 'AudioRenderCapacity'");
        }
        if (isFunction(value) || value === null) {
          this.#onupdate = value;
        }
      }
      start(options = null) {
        if (!(this instanceof _AudioRenderCapacity)) {
          throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioRenderCapacity'`);
        }
        let targetOptions = {};
        if (typeof options === "object" && options !== null) {
          if (!("updateInterval" in options)) {
            throw new TypeError(`Failed to execute 'start' on 'AudioRenderCapacity': Failed to read the 'updateInterval' property on 'AudioRenderCapacityOptions'`);
          }
          targetOptions.updateInterval = conversions["double"](options.updateInterval, {
            context: `Failed to execute 'start' on 'AudioRenderCapacity': Failed to read the 'updateInterval' property on 'AudioRenderCapacityOptions': The provided value ()`
          });
        } else {
          targetOptions.updateInterval = 1;
        }
        return this[kNapiObj].start(targetOptions);
      }
      stop() {
        if (!(this instanceof _AudioRenderCapacity)) {
          throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioRenderCapacity'`);
        }
        return this[kNapiObj].start();
      }
    };
    Object.defineProperties(AudioRenderCapacity, {
      length: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: 0
      }
    });
    Object.defineProperties(AudioRenderCapacity.prototype, {
      [Symbol.toStringTag]: {
        __proto__: null,
        writable: false,
        enumerable: false,
        configurable: true,
        value: "AudioRenderCapacity"
      },
      onupdate: kEnumerableProperty,
      start: kEnumerableProperty,
      stop: kEnumerableProperty
    });
    module2.exports = AudioRenderCapacity;
  }
});

// package/js/PeriodicWave.js
var require_PeriodicWave = __commonJS({
  "package/js/PeriodicWave.js"(exports2, module2) {
    var conversions = require_lib();
    var { throwSanitizedError } = require_errors();
    var { toSanitizedSequence } = require_cast();
    var { kNapiObj } = require_symbols();
    var { kHiddenProperty } = require_utils();
    module2.exports = (jsExport2, nativeBinding2) => {
      class PeriodicWave {
        constructor(context, options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'PeriodicWave': 1 argument required, but only ${arguments.length} present`);
          }
          if (!(context instanceof jsExport2.BaseAudioContext)) {
            throw new TypeError(`Failed to construct 'PeriodicWave': argument 1 is not of type BaseAudioContext`);
          }
          const parsedOptions = {};
          if (options && "real" in options) {
            try {
              parsedOptions.real = toSanitizedSequence(options.real, Float32Array);
            } catch (err) {
              throw new TypeError(`Failed to construct 'PeriodicWave': Failed to read the 'real' property from PeriodicWaveOptions: The provided value ${err.message}`);
            }
          }
          if (options && "imag" in options) {
            try {
              parsedOptions.imag = toSanitizedSequence(options.imag, Float32Array);
            } catch (err) {
              throw new TypeError(`Failed to construct 'PeriodicWave': Failed to read the 'imag' property from PeriodicWaveOptions: The provided value ${err.message}`);
            }
          }
          if (options && "disableNormalization" in options) {
            parsedOptions.disableNormalization = conversions["boolean"](options.disableNormalization, {
              context: `Failed to construct 'PeriodicWave': Failed to read the 'imag' property from PeriodicWaveOptions: The provided value`
            });
          } else {
            parsedOptions.disableNormalization;
          }
          try {
            const napiObj = new nativeBinding2.PeriodicWave(context[kNapiObj], parsedOptions);
            Object.defineProperty(this, kNapiObj, {
              value: napiObj,
              ...kHiddenProperty
            });
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(PeriodicWave, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(PeriodicWave.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "PeriodicWave"
        }
      });
      return PeriodicWave;
    };
  }
});

// package/js/AudioBuffer.js
var require_AudioBuffer = __commonJS({
  "package/js/AudioBuffer.js"(exports2, module2) {
    var conversions = require_lib();
    var {
      throwSanitizedError
    } = require_errors();
    var {
      kEnumerableProperty,
      kHiddenProperty
    } = require_utils();
    var {
      kNapiObj
    } = require_symbols();
    module2.exports = (_jsExport, nativeBinding2) => {
      class AudioBuffer {
        constructor(options) {
          if (arguments.length < 1) {
            throw new TypeError(`Failed to construct 'AudioBuffer': 1 argument required, but only ${arguments.length} present`);
          }
          if (typeof options !== "object") {
            throw new TypeError(`Failed to construct 'AudioBuffer': argument 1 is not of type 'AudioBufferOptions'`);
          }
          if (kNapiObj in options) {
            Object.defineProperty(this, kNapiObj, {
              value: options[kNapiObj],
              ...kHiddenProperty
            });
          } else {
            const parsedOptions = {};
            if (options.numberOfChannels !== void 0) {
              parsedOptions.numberOfChannels = conversions["unsigned long"](options.numberOfChannels, {
                enforceRange: true,
                context: `Failed to construct 'AudioBuffer': Failed to read the 'numberOfChannels' property from AudioBufferOptions: numberOfCHannels`
              });
            } else {
              parsedOptions.numberOfChannels = 1;
            }
            if (options.length === void 0) {
              throw new TypeError(`Failed to construct 'AudioBuffer': Failed to read the 'numberOfChannels' property from AudioBufferOptions: required member is undefined`);
            }
            parsedOptions.length = conversions["unsigned long"](options.length, {
              enforceRange: true,
              context: `Failed to construct 'AudioBuffer': Failed to read the 'length' property from AudioBufferOptions: length`
            });
            if (options.sampleRate === void 0) {
              throw new TypeError(`Failed to construct 'AudioBuffer': Failed to read the 'numberOfChannels' property from AudioBufferOptions: required member is undefined`);
            }
            parsedOptions.sampleRate = conversions["float"](options.sampleRate, {
              context: `Failed to construct 'AudioBuffer': Failed to read the 'sampleRate' property from AudioBufferOptions: sampleRate`
            });
            let napiObj;
            try {
              napiObj = new nativeBinding2.AudioBuffer(parsedOptions);
            } catch (err) {
              throwSanitizedError(err);
            }
            Object.defineProperty(this, kNapiObj, {
              value: napiObj,
              ...kHiddenProperty
            });
          }
        }
        get sampleRate() {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          return this[kNapiObj].sampleRate;
        }
        get duration() {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          return this[kNapiObj].duration;
        }
        get length() {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          return this[kNapiObj].length;
        }
        get numberOfChannels() {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          return this[kNapiObj].numberOfChannels;
        }
        copyFromChannel(destination, channelNumber, bufferOffset = 0) {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          if (arguments.length < 2) {
            throw new TypeError(`Failed to execute 'copyFromChannel' on 'AudioBuffer': 2 argument required, but only ${arguments.length} present`);
          }
          if (!(destination instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'copyFromChannel' on 'AudioBuffer': parameter 1 is not of type 'Float32Array'`);
          }
          if (channelNumber < 0) {
            throw new DOMException(`Failed to execute 'copyFromChannel' on 'AudioBuffer': channelNumber must equal or greater than 0`, "IndexSizeError");
          }
          channelNumber = conversions["unsigned long"](channelNumber, {
            context: `Failed to execute 'copyFromChannel' on 'AudioBuffer': channelNumber`
          });
          bufferOffset = conversions["unsigned long"](bufferOffset, {
            context: `Failed to execute 'copyFromChannel' on 'AudioBuffer': bufferOffset`
          });
          try {
            this[kNapiObj].copyFromChannel(destination, channelNumber, bufferOffset);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        copyToChannel(source, channelNumber, bufferOffset = 0) {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          if (arguments.length < 2) {
            throw new TypeError(`Failed to execute 'copyToChannel' on 'AudioBuffer': 2 argument required, but only ${arguments.length} present`);
          }
          if (!(source instanceof Float32Array)) {
            throw new TypeError(`Failed to execute 'copyToChannel' on 'AudioBuffer': source is not of type 'Float32Array'`);
          }
          if (channelNumber < 0) {
            throw new DOMException(`Failed to execute 'copyToChannel' on 'AudioBuffer': channelNumber must equal or greater than 0`, "IndexSizeError");
          }
          channelNumber = conversions["unsigned long"](channelNumber, {
            context: `Failed to execute 'copyToChannel' on 'AudioBuffer': channelNumber`
          });
          bufferOffset = conversions["unsigned long"](bufferOffset, {
            context: `Failed to execute 'copyToChannel' on 'AudioBuffer': bufferOffset`
          });
          try {
            this[kNapiObj].copyToChannel(source, channelNumber, bufferOffset);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
        getChannelData(channel) {
          if (!(this instanceof AudioBuffer)) {
            throw new TypeError(`Invalid Invocation: Value of 'this' must be of type 'AudioBuffer'`);
          }
          if (arguments.length < 1) {
            throw new TypeError(`Failed to execute 'getChannelData' on 'AudioBuffer': 1 argument required, but only ${arguments.length} present`);
          }
          if (channel < 0) {
            throw new DOMException(`Failed to execute 'getChannelData' on 'AudioBuffer': channel must equal or greater than 0`, "IndexSizeError");
          }
          channel = conversions["unsigned long"](channel, {
            context: `Failed to execute 'getChannelData' on 'AudioBuffer': channel`
          });
          try {
            return this[kNapiObj].getChannelData(channel);
          } catch (err) {
            throwSanitizedError(err);
          }
        }
      }
      Object.defineProperties(AudioBuffer, {
        length: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: 1
        }
      });
      Object.defineProperties(AudioBuffer.prototype, {
        [Symbol.toStringTag]: {
          __proto__: null,
          writable: false,
          enumerable: false,
          configurable: true,
          value: "AudioBuffer"
        },
        sampleRate: kEnumerableProperty,
        duration: kEnumerableProperty,
        length: kEnumerableProperty,
        numberOfChannels: kEnumerableProperty,
        copyFromChannel: kEnumerableProperty,
        copyToChannel: kEnumerableProperty,
        getChannelData: kEnumerableProperty
      });
      return AudioBuffer;
    };
  }
});

// package/index.cjs
var nativeBinding = require_load_native();
var jsExport = {};
jsExport.OfflineAudioCompletionEvent = require_Events().OfflineAudioCompletionEvent;
jsExport.AudioProcessingEvent = require_Events().AudioProcessingEvent;
jsExport.AudioRenderCapacityEvent = require_Events().AudioRenderCapacityEvent;
jsExport.BaseAudioContext = require_BaseAudioContext()(jsExport, nativeBinding);
jsExport.AudioContext = require_AudioContext()(jsExport, nativeBinding);
jsExport.OfflineAudioContext = require_OfflineAudioContext()(jsExport, nativeBinding);
jsExport.ScriptProcessorNode = require_ScriptProcessorNode()(jsExport, nativeBinding);
jsExport.AudioWorkletNode = require_AudioWorkletNode()(jsExport, nativeBinding);
jsExport.AnalyserNode = require_AnalyserNode()(jsExport, nativeBinding);
jsExport.AudioBufferSourceNode = require_AudioBufferSourceNode()(jsExport, nativeBinding);
jsExport.BiquadFilterNode = require_BiquadFilterNode()(jsExport, nativeBinding);
jsExport.ChannelMergerNode = require_ChannelMergerNode()(jsExport, nativeBinding);
jsExport.ChannelSplitterNode = require_ChannelSplitterNode()(jsExport, nativeBinding);
jsExport.ConstantSourceNode = require_ConstantSourceNode()(jsExport, nativeBinding);
jsExport.ConvolverNode = require_ConvolverNode()(jsExport, nativeBinding);
jsExport.DelayNode = require_DelayNode()(jsExport, nativeBinding);
jsExport.DynamicsCompressorNode = require_DynamicsCompressorNode()(jsExport, nativeBinding);
jsExport.GainNode = require_GainNode()(jsExport, nativeBinding);
jsExport.IIRFilterNode = require_IIRFilterNode()(jsExport, nativeBinding);
jsExport.MediaStreamAudioSourceNode = require_MediaStreamAudioSourceNode()(jsExport, nativeBinding);
jsExport.OscillatorNode = require_OscillatorNode()(jsExport, nativeBinding);
jsExport.PannerNode = require_PannerNode()(jsExport, nativeBinding);
jsExport.StereoPannerNode = require_StereoPannerNode()(jsExport, nativeBinding);
jsExport.WaveShaperNode = require_WaveShaperNode()(jsExport, nativeBinding);
jsExport.AudioNode = require_AudioNode();
jsExport.AudioScheduledSourceNode = require_AudioScheduledSourceNode();
jsExport.AudioParam = require_AudioParam();
jsExport.AudioDestinationNode = require_AudioDestinationNode();
jsExport.AudioListener = require_AudioListener();
jsExport.AudioWorklet = require_AudioWorklet();
jsExport.AudioParamMap = require_AudioParamMap();
jsExport.AudioRenderCapacity = require_AudioRenderCapacity();
jsExport.PeriodicWave = require_PeriodicWave()(jsExport, nativeBinding);
jsExport.AudioBuffer = require_AudioBuffer()(jsExport, nativeBinding);
jsExport.mediaDevices = {};
var enumerateDevicesSync = nativeBinding.mediaDevices.enumerateDevices;
jsExport.mediaDevices.enumerateDevices = async function enumerateDevices() {
  const list = enumerateDevicesSync();
  return Promise.resolve(list);
};
var getUserMediaSync = nativeBinding.mediaDevices.getUserMedia;
jsExport.mediaDevices.getUserMedia = async function getUserMedia(options) {
  if (options === void 0) {
    throw new TypeError('Failed to execute "getUserMedia" on "MediaDevices": audio must be requested');
  }
  const stream = getUserMediaSync(options);
  return Promise.resolve(stream);
};
module.exports = jsExport;
