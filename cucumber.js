export default {
  default: {
    paths: ['features/**/*.feature'],
    require: ['features/steps/**/*.js'],
    requireModule: ['@babel/register'],
    format: ['progress-bar', 'html:test-results.html'],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    tags: '@wip and not @skip'
  }
};
