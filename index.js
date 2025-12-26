const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// IDS DE TUS CANALES
const CANAL_A = "1454124278860615823";
const CANAL_B = "1454124313639649330";

client.once("ready", () => {
    console.log("✅ Bot encendido y listo");
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (message.channel.id !== CANAL_A) return;

    try {
        const canalB = await client.channels.fetch(CANAL_B);

        const files = message.attachments.map(att => ({
            attachment: att.url,
            name: att.name
        }));

        await canalB.send({
            content: `📩 **Reintegro de ${message.author.tag}:**\n${message.content || "*Sin texto*"}`,
            files
        });

        const aviso = await message.channel.send(
            `✅ ${message.author} Tu mensaje fue enviado correctamente hacia la cúpula.`
        );

        setTimeout(() => {
            aviso.delete().catch(() => {});
        }, 5000);

        await message.delete();
    } catch (error) {
        console.error("❌ Error:", error);
    }
});

// 🔐 TOKEN DESDE VARIABLE DE ENTORNO
client.login(process.env.TOKEN);
