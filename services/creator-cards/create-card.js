const { ulid } = require('ulid');
const validator = require('@app-core/validator');
const { throwAppError } = require('@app-core/errors');
const { CreatorCardsMessages } = require('@app/messages');
const CreatorCardRepository = require('@app/repository/creator-card');
const { createCardSpec } = require('../../specs/creator-cards/validation');

const parsedCreateCardSpec = validator.parse(createCardSpec);

async function createCard(serviceData) {
  // 1. Validate incoming data against VSL spec
  const validatedData = validator.validate(serviceData, parsedCreateCardSpec);

  // 2. Custom Business Rule Validations
  if (validatedData.access_type === 'private' && !validatedData.access_code) {
    throwAppError(CreatorCardsMessages.AC01, 'AC01');
  }

  if (
    (validatedData.access_type === 'public' || !validatedData.access_type) &&
    validatedData.access_code
  ) {
    throwAppError(CreatorCardsMessages.AC05, 'AC05');
  }

  // 3. Slug Configuration
  let generatedSlug = validatedData.slug;
  if (generatedSlug) {
    // Check if the provided slug is already taken
    const existing = await CreatorCardRepository.findOne({ query: { slug: generatedSlug } });
    if (existing) {
      throwAppError(CreatorCardsMessages.SL02, 'SL02');
    }
  } else {
    // Auto-generate slug from title
    let baseSlug = validatedData.title
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-_]/g, '');

    const existing = await CreatorCardRepository.findOne({ query: { slug: baseSlug } });
    if (baseSlug.length < 5 || existing) {
      // Generate 6 random alphanumeric characters
      const randomSuffix = Math.random().toString(36).substring(2, 8);
      baseSlug = `${baseSlug}-${randomSuffix}`;
    }
    generatedSlug = baseSlug;
  }

  // 4. Create the card
  const newCardData = {
    _id: ulid(),
    ...validatedData,
    slug: generatedSlug,
    access_type: validatedData.access_type || 'public',
  };

  const createdCard = await CreatorCardRepository.create(newCardData);

  // 5. Format the response
  const responseData = createdCard.toJSON ? createdCard.toJSON() : createdCard;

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
    access_code: responseData.access_code || null,
    created: responseData.created,
    updated: responseData.updated,
    deleted: null,
  };
}

module.exports = createCard;
