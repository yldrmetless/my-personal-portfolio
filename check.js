const { register } = require('ts-node');
register({ project: './tsconfig.json' });
try {
    require('./jest.config.ts');
    console.log("SUCCESS");
} catch (e) {
    console.error(e);
}
