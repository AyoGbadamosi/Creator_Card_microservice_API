const { CreatorCardConstants } = require('../../constants');

const { CARD_STATUSES, ACCESS_TYPES, CURRENCIES } = CreatorCardConstants;

const createCardSpec = `root {
  title string<trim|minLength:3|maxLength:100>
  description? string<trim|maxLength:500>
  slug? string<trim|minLength:5|maxLength:50>
  creator_reference string<trim|length:20>
  links[]? {
    title string<trim|minLength:1|maxLength:100>
    url string<trim|maxLength:200|startsWith:http>
  }
  service_rates? {
    currency string(${CURRENCIES.join('|')})
    rates[] {
      name string<trim|minLength:3|maxLength:100>
      description? string<trim|maxLength:250>
      amount number<min:1>
    }
  }
  status string(${CARD_STATUSES.join('|')})
  access_type? string(${ACCESS_TYPES.join('|')})
  access_code? string<trim|length:6>
}`;

const deleteCardSpec = `root {
  creator_reference string<trim|length:20>
}`;

module.exports = {
  createCardSpec,
  deleteCardSpec,
};
