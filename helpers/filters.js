/**
 * Build request params from user's selected advanced filters.
 * - Processes filters with nested structure (availability, accuracy, type, value)
 * - Builds parameter keys in format: filterId[availability=value][accuracy=value1,value2][type=value1,value2]
 * - The 'value' field always becomes the parameter value
 *
 * @param {Record<string, any>} filters - Selected filters data from UI
 * @param {Object} - Advanced filters config
 * @returns {Record<string, string>} - Flat map of request params
 */
export function buildFilterParams(filters) {
  const params = {};

  for (const [filterId, filterData] of Object.entries(filters)) {
    if (!filterData || !Array.isArray(filterData)) continue;

    for (const filterItem of filterData) {
      if (!filterItem || typeof filterItem !== 'object') continue;

      // Build modifiers string
      const modifiers = [];

      const filterItemKeys = Object.keys(filterItem)
      filterItemKeys.forEach((key) => {
        if ([':from', ':to', 'value', '_dates'].includes(key)) return
        const filterItemValue = filterItem[key];
        if (filterItemValue !== undefined) {
          let typeValues = '';
          if (filterItemValue) {
            typeValues = Array.isArray(filterItemValue)
              ? filterItemValue.map(item => item.id || item).join(',')
              : [null, undefined, NaN].includes(filterItemValue?.id) ? filterItemValue : filterItemValue.id
          }
          modifiers.push(`[${key}%3D${typeValues}]`);
        }
      })

      let param = `${filterId}`

      if (filterItem["_dates"]) param = `${param}_${filterItem["_dates"]?.id || filterItem["_dates"]}`.replace('__', '_');

      param = `${param}${modifiers.join('')}`

      // Handle ranges (:from / :to)
      if (filterItem[":from"]) {
        const paramKey = `${param}:from`;
        params[paramKey] = String(filterItem[":from"]);
      }
      if (filterItem[":to"]) {
        const paramKey = `${param}:to`;
        params[paramKey] = String(filterItem[":to"]);
      }

      // Set the regular value (always process value if present)
      if (filterItem.value !== undefined) {
        const paramKey = `${param}`;
        // Format value properly
        params[paramKey] = formatFilterValue(filterItem.value?.id || filterItem.value);
      } else if (!filterItem[":from"] && !filterItem[":to"]) {
        const paramKey = `${param}`;
        params[paramKey] = '';
      }
    }
  }

  return params;
}

/**
 * Build request params from user's selected filters and config.
 * - Joins array 'value' into comma-separated string.
 * - Adds ':from' / ':to' for range filters.
 * - Supports per-option `param` for filters with `isMultiParams: true`.
 * - Skips empty 'value' arrays.
 *
 * @param {Record<string, any>} filters - Selected filters data from UI
 * @param {{ filters: Array<any> }} config - Filters config JSON
 * @returns {Record<string, string>} - Flat map of request params
 */
export function buildBasicFilterParams(filters, config) {
  const params = {};

  // First, process configured filters
  for (const filter of config) {
    const filterId = filter.id;
    const selected = filters[filterId];
    if (!selected) continue; // Skip if filter not present in selection

    // Build modifiers string like [availability=is_any_of][is_current=]...
    const modifiers = buildModifiers(filter);

    // --- isMultiParams mode (e.g., assets_bundle) ---
    if (filter.isMultiParams) {
      // Collect all options where a `param` can be defined
      const optionIndex = indexOptionsById(filter);

      // Only if user selected non-empty value
      if (Array.isArray(selected.value) && selected.value.length > 0) {
        for (const v of selected.value) {
          const opt = optionIndex[v.id];
          // Only generate a param if `param` exists on the option
          if (opt && opt.param) {
            // For multi-param filters we emit separate params per option.param
            // Value convention: "1" meaning "enabled/selected"

            if (v?.from || v?.to) {
              if (v?.from) params[`${opt.param}${modifiers}:from`] = Number(v.from)
              if (v?.to) params[`${opt.param}${modifiers}:to`] = Number(v.to)
            }
            else params[`${opt.param}${modifiers}`] = "1";
          }
        }
      }

      // Ranges are not typical for isMultiParams groups, but if they appear, ignore by default
      // (remove the following two 'if' blocks if you want to forbid ranges entirely)
      if (selected[":from"]) {
        // Nothing to do for :from in isMultiParams mode (no single base key)
      }
      if (selected[":to"]) {
        // Nothing to do for :to in isMultiParams mode (no single base key)
      }

      continue; // Done with this filter
    }

    // --- Standard mode ---

    // Handle checkbox/multiselect "value" (only if non-empty)
    if (Array.isArray(selected.value) && selected.value.length > 0) {
      const ids = selected.value.map(v => v?.id || v).join("|"); // comma-separated IDs
      params[`${filterId}${modifiers}`] = ids;
    }

    // Handle ranges (:from / :to)
    if (selected[":from"] || selected?.value?.form) {
      params[`${filterId}${modifiers}:from`] = selected[":from"] || selected?.value?.form;
    }
    if (selected[":to"]) {
      params[`${filterId}${modifiers}:to`] = selected[":to"];
    }
  }

  // Process unconfigured filters (like le_ps_products)
  for (const [filterId, selected] of Object.entries(filters)) {
    // Skip if already processed in config
    if (config.some(filter => filter.id === filterId)) continue;

    // Skip if no value or empty value
    if (!selected || !selected.value || (Array.isArray(selected.value) && selected.value.length === 0)) continue;

    // Default modifiers for unconfigured filters
    const modifiers = "[availability%3Dis_any_of]";

    // Handle array values (multiselect)
    if (Array.isArray(selected.value) && selected.value.length > 0) {
      const ids = selected.value.map(v => v?.id || v).join("|");
      params[`${filterId}${modifiers}`] = ids;
    }

    // Handle ranges
    if (selected[":from"]) {
      params[`${filterId}${modifiers}:from`] = selected[":from"];
    }
    if (selected[":to"]) {
      params[`${filterId}${modifiers}:to`] = selected[":to"];
    }
  }

  return params;
}

/**
 * Builds modifiers string from filter config.
 * Example: [availability=is_any_of][is_current=][type=]
 * - For 'availability' we default to 'is_any_of'
 * - For others we keep empty value (=) unless UI provides something else later.
 */
function buildModifiers(filter) {
  let out = "";

  if (Array.isArray(filter.modifiers)) {
    out += filter.modifiers
      .map(m => `[${m}%3D${m === "availability" ? "is_any_of" : ""}]`)
      .join("");
  }

  if (filter.fixedModifiers) {
    out += Object.entries(filter.fixedModifiers)
      .map(([k, v]) => `[${k}%3D${v}]`)
      .join("");
  }

  return out;
}

/**
 * Collects options by id from all fields in a filter.
 * Looks into both `field.options` and `field.popup.options`.
 * Returns a map: { [optionId]: optionObject }
 */
function indexOptionsById(filter) {
  const byId = {};

  // Flatten fields because they may be nested arrays (groups/rows)
  const fields = flattenFields(filter.fields);

  for (const f of fields) {
    if (!f || typeof f !== "object") continue;

    const candidates = []
      .concat(Array.isArray(f.options) ? f.options : [])
      .concat(f.popup && Array.isArray(f.popup.options) ? f.popup.options : []);

    for (const opt of candidates) {
      if (opt && opt.id != null) {
        byId[String(opt.id)] = opt;
      }
    }
  }

  return byId;
}

/**
 * Flattens filter.fields which can be:
 * - array of field objects
 * - array of arrays (for grouped inputs in rows)
 */
function flattenFields(fields) {
  const flat = [];
  if (!Array.isArray(fields)) return flat;

  for (const item of fields) {
    if (Array.isArray(item)) {
      for (const sub of item) flat.push(sub);
    } else {
      flat.push(item);
    }
  }
  return flat;
}

/**
 * Formats filter value for API request.
 * - If array of objects: extracts 'id' or 'location' fields and joins with '|'
 * - If array of primitives: joins with ','
 * - If single value: converts to string
 * - If empty/null: returns empty string
 */
function formatFilterValue(value) {
  if (!value) return '';

  if (Array.isArray(value)) {
    if (value.length === 0) return '';

    // Check if first item is an object
    if (typeof value[0] === 'object' && value[0] !== null) {
      // Extract id or location field and join with |
      return value
        .map(item => item.id || item.location || item)
        .filter(Boolean)
        .join('|');
    } else {
      // Array of primitives - join with comma
      return value.join(',');
    }
  }

  return String(value);
}
