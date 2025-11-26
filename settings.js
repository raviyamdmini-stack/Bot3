/* 
-( 𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 )-
𝗡𝗮𝗺𝗲 : GTRD CRASHER VER 1.0

𝗗𝗲𝘃𝗼𝗹𝗼𝗽𝗲𝗿 : 𝗫 - 𝗗𝗶𝗺𝘇
𝗦𝘂𝗺𝗯𝗲𝗿 𝗦𝗰𝗿𝗶𝗽𝘁 : https://whatsapp.com/channel/0029Vb6oAyDGzzKYCNTtLA0n

𝗖𝗼𝗻𝘁𝗮𝗰𝘁 𝗗𝗲𝘃𝗼𝗹𝗼𝗽𝗲𝗿
- Whatsapp : 6285520956391
- Whatsapp Cadangan : 628999173883
- Telegram : @xzxzdimz

𝗠𝗔𝗥𝗚𝗔 𝗫𝗜𝗢𝗡 : 
- t.me/margaxion

𝗠𝘆 𝗖𝗵𝗮𝗻𝗻𝗲𝗹 : 
https://whatsapp.com/channel/0029Vb6oAyDGzzKYCNTtLA0n

𝗡𝗼 𝗛𝗮𝗽𝘂𝘀 𝗖𝗿𝗲𝗮𝗱𝗶𝘁 𝗗𝗮𝗻 𝗦𝘂𝗺𝗯𝗲𝗿 !!!
𝗛𝗮𝗿𝗴𝗮𝗶 𝗣𝗲𝗺𝗯𝘂𝗮𝘁 𝗦𝗰𝗿𝗶𝗽𝘁 

*/

// Module
const fs = require('fs')
global.connect = true
global.publicX = true

// GLOBAL NAME X OWNER
global.owner = '6285520956393'
global.developer = "⏤͟͟͞͞☆ 𝗫𝗜𝗢𝗡 「 DIMZ 」" //Dev Name
global.botname = "⏤͟͟͞͞◉⃤⃝⃟𝗚𝗧𝗥𝗗 𝗖𝗥𝗔𝗦𝗛 👹☠️" //Bot Name
global.version = "1.0.0" //Version Bot

//Sticker Setiings
global.packname = "Sticker By Dimz" //Pack Name 
global.author = "𝗗𝗜𝗠𝗭" // Author

//Social Media Settings
global.ytube = "https://youtube.com/@xion-dimz023"
global.ttok = "@xion-dimz023"
global.igram = "@xion-dimz023"
global.chtele = "t.me/"
global.tgram = "https://t.me/alwaysmodz"
global.limitCount = 1,

global.mess = {
 owner: '*You Are Mo Owner*',
 premium: '*You are not premium*'
}

//System Bot Settings
global.prefa = ['','!','.',',','🐤','🗿'] // Prefix // Not Change

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})