const { throwAppError } = require('@app-core/errors');
const { CreatorCardsMessages } = require('@app/messages');
const CreatorCardRepository = require('@app/repository/creator-card');

async function getCard(serviceData) {
  const { slug, access_code: accessCode } = serviceData;

  // 1. Query the database by slug
  const card = await CreatorCardRepository.findOne({ query: { slug } });

  if (!card) {
    throwAppError(CreatorCardsMessages.NF01, 'NF01');
  }

  // 2. Draft check
  if (card.status === 'draft') {
    throwAppError(CreatorCardsMessages.NF02, 'NF02');
  }

  // 3. Access control check
  if (card.access_type === 'private') {
    if (!accessCode) {
      throwAppError(CreatorCardsMessages.AC03, 'AC03');
    }
    if (card.access_code !== accessCode) {
      throwAppError(CreatorCardsMessages.AC04, 'AC04');
    }
  }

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
    created: responseData.created,
    updated: responseData.updated,
    deleted: null,
  };
}

module.exports = getCard;
