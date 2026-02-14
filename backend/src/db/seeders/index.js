const chalk = require("chalk");
const seedAppSettings = require("./appSettingsSeeder");

const runSeeders = async () => {
    let hasErrors = false;

    try {
        const seededAppSettings = await seedAppSettings();
        if (seededAppSettings) {
            console.log(chalk.green("✅ Seeded default App Settings."));
        }
    } catch (error) {
        console.error(chalk.red("❌ Error in App Settings Seeder:"), error);
        hasErrors = true;
    }

    if (hasErrors) {
        console.log(chalk.bgRed.white("⚠️ Seeders completed with some errors."));
        process.exit(1);
    }
};

module.exports = runSeeders;
