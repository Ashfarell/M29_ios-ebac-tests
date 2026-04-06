export const config = {

    runner: 'local',

    user: 'ashfarell_pKXr3e',
    key: 'wwt6QvgBsLnuBoc2p9zT',

    hostname: 'hub-cloud.browserstack.com',
    port: 443,
    protocol: 'https',
    path: '/wd/hub',

    // resto igual...


    specs: [
        './test/specs/**/*.js'
    ],

    exclude: [
        './test/specs/_test.e2e.js'
    ],

    maxInstances: 1,

    capabilities: [{
        platformName: 'iOS',
        'appium:deviceName': 'iPhone 14',
        'appium:platformVersion': '16',
        'appium:app': 'bs://dffdb94384ba9af7f67c059bc39df6ee98ed5659',
        'appium:automationName': 'XCUITest'
    }],

    framework: 'mocha',

    mochaOpts: {
        timeout: 60000
    }
}