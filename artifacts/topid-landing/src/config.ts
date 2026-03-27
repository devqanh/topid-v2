const config = {
  discordWebhookUrl:
    import.meta.env.VITE_DISCORD_WEBHOOK_URL ||
    "https://discord.com/api/webhooks/PASTE_YOUR_WEBHOOK_URL_HERE",
};

export default config;
