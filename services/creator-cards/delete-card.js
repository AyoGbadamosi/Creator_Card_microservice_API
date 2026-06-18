const validator = require('@app-core/validator');
const { throwAppError } = require('@app-core/errors');
const { CreatorCardsMessages } = require('@app/messages');
const CreatorCardRepository = require('@app/repository/creator-card');
const { deleteCardSpec } = require('../../specs/creator-cards/validation');

const parsedDeleteCardSpec = validator.parse(deleteCardSpec);

async function deleteCard(serviceData) {
  const { slug, body } = serviceData;

  const validatedBody = validator.validate(body, parsedDeleteCardSpec);

  // 1. Query database by slug
  const card = await CreatorCardRepository.findOne({ query: { slug } });

  if (!card) {
    throwAppError(CreatorCardsMessages.NF01, 'NF01');
  }

  // 2. Validate creator_reference
  if (card.creator_reference !== validatedBody.creator_reference) {
    throwAppError('Permission denied: creator reference does not match', 'PERMERR');
  }

  // 3. Delete the card (soft delete)
  await CreatorCardRepository.deleteOne({ query: { slug } });

  // 4. Format response
  const responseData = card.toJSON ? card.toJSON() : card;

  return {
    id: responseData._id,
    title: responseData.title,
    description: responseData.description || null,
    slug: responseData.slug,
    creator_reference: responseData.creator_reference,
    links: responseData.links || [],
    service_rates: {
      currency: responseData.service_rates?.currency || null,
      rates: responseData.service_rates?.rates || [],
    },
    status: responseData.status,
    access_type: responseData.access_type,
    access_code: null, // Set to null on success delete response shape
    created: responseData.created,
    updated: responseData.updated,
    deleted: Date.now(),
  };
}

module.exports = deleteCard;
