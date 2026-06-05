// window.storage shim — replicates the Anthropic artifact storage API
// using browser localStorage. Lets App.jsx run unchanged outside the
// artifact sandbox.
//
// Same contract: returns { key, value, shared } on get/set, throws on
// missing key (matching artifact behavior so the existing try/catch
// logic in useStorage works without modification).

const storage = {
  get: async (key) => {
    const value = localStorage.getItem(key);
    if (value === null) {
      throw new Error(`Key '${key}' not found`);
    }
    return { key, value, shared: false };
  },

  set: async (key, value) => {
    localStorage.setItem(key, value);
    return { key, value, shared: false };
  },

  delete: async (key) => {
    localStorage.removeItem(key);
    return { key, deleted: true, shared: false };
  },

  list: async (prefix) => {
    const all = Object.keys(localStorage);
    const keys = prefix ? all.filter(k => k.startsWith(prefix)) : all;
    return { keys, prefix, shared: false };
  },
};

if (typeof window !== 'undefined') {
  window.storage = storage;
}

export default storage;
