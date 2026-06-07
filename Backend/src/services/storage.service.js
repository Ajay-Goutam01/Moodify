const ImageKit = require("@imagekit/nodejs").default;

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile({ buffer, fileName, folder = "" }) {
  if (!fileName) {
    throw new Error("fileName is missing");
  }

  const file = await client.files.upload({
    file: await ImageKit.toFile(Buffer.from(buffer)),
    fileName,
    folder,
  });

  return file;
}

module.exports = { uploadFile };
