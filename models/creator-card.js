const { ModelSchema, SchemaTypes, DatabaseModel } = require('@app-core/mongoose');
const { CreatorCardConstants } = require('../constants');

const modelName = 'creator_cards';

const schemaConfig = {
  _id: { type: SchemaTypes.ULID, required: true },
  title: { type: SchemaTypes.String },
  description: { type: SchemaTypes.String },
  slug: { type: SchemaTypes.String, index: true, unique: true },
  creator_reference: { type: SchemaTypes.String },
  links: [
    {
      title: { type: SchemaTypes.String },
      url: { type: SchemaTypes.String },
      _id: false,
    },
  ],
  service_rates: {
    currency: { type: SchemaTypes.String },
    rates: [
      {
        name: { type: SchemaTypes.String },
        description: { type: SchemaTypes.String },
        amount: { type: SchemaTypes.Number },
        _id: false,
      },
    ],
    _id: false,
  },
  status: { type: SchemaTypes.String, enum: CreatorCardConstants.CARD_STATUSES },
  access_type: { type: SchemaTypes.String, enum: CreatorCardConstants.ACCESS_TYPES },
  access_code: { type: SchemaTypes.String },
  created: { type: SchemaTypes.Number },
  updated: { type: SchemaTypes.Number },
  deleted: { type: SchemaTypes.Number },
};

const modelSchema = new ModelSchema(schemaConfig, { collection: modelName });

module.exports = DatabaseModel.model(modelName, modelSchema, { paranoid: true });
