const Attribute = require("../models/attribut.model");

/**
 * Validate product attributes against attribute schema
 * Supports:
 * - Multi-valued attributes (arrays)
 * - Single-valued attributes
 * - Data type validation
 */
async function validateProductAttributes(
  domainName,
  categoryId,
  subCategoryId,
  attributes
) {
  if (!Array.isArray(attributes) || attributes.length === 0) {
    throw new Error("Product attributes are required");
  }

  /* Fetch attribute definitions */
  const definedAttributes = await Attribute.find({
    domainName,
    categoryId,
    subCategoryId,
  });

  if (!definedAttributes.length) {
    throw new Error("No attributes configured for this sub-category");
  }

  /* Map attribute definitions */
  const attributeMap = new Map();
  definedAttributes.forEach((attr) => {
    attributeMap.set(attr._id.toString(), attr);
  });

  /* =========================
     Validate Required & Existence
  ========================= */

  for (const item of attributes) {
    if (!item.attributeId) {
      throw new Error("attributeId is required");
    }

    const schemaAttr = attributeMap.get(item.attributeId.toString());

    if (!schemaAttr) {
      throw new Error(`Invalid attribute reference`);
    }

    const value = item.value;

    /* Value existence check (ARRAY SAFE) */
    const isEmptyArray =
      Array.isArray(value) && value.length === 0;

    const isEmptyScalar =
      !Array.isArray(value) &&
      (value === undefined || value === null || value === "");

    if (isEmptyArray || isEmptyScalar) {
      throw new Error(`Values required for ${schemaAttr.attributeKey}`);
    }

    /* =========================
       Data Type Validation
    ========================= */

    const valuesToValidate = Array.isArray(value) ? value : [value];

    for (const v of valuesToValidate) {
      switch (schemaAttr.dataType) {
        case "string":
          if (typeof v !== "string") {
            throw new Error(
              `Invalid value for ${schemaAttr.attributeKey}. Expected text`
            );
          }
          break;

        case "number":
          if (isNaN(Number(v))) {
            throw new Error(
              `Invalid value for ${schemaAttr.attributeKey}. Expected number`
            );
          }
          break;

        case "boolean":
          if (
            typeof v !== "boolean" &&
            v !== "true" &&
            v !== "false"
          ) {
            throw new Error(
              `Invalid value for ${schemaAttr.attributeKey}. Expected boolean`
            );
          }
          break;

        case "date":
          if (isNaN(Date.parse(v))) {
            throw new Error(
              `Invalid value for ${schemaAttr.attributeKey}. Expected date`
            );
          }
          break;

        default:
          throw new Error(
            `Unsupported data type for ${schemaAttr.attributeKey}`
          );
      }
    }
  }

  return true;
}

module.exports = {
  validateProductAttributes,
};
