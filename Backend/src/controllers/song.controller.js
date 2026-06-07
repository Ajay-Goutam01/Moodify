const songModel = require('../models/song.model');
const storageService = require('../services/storage.service');
const id3 = require('node-id3');

async function uploadSong(req, res) {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Song file is required"
            });
        }

        const mood = req.body.mood?.toLowerCase();

        const songBuffer = req.file.buffer;

        const tags = id3.read(songBuffer);

        console.log("TAGS:", tags);

        const title =
            tags?.title ||
            req.file.originalname.split(".")[0] ||
            `song-${Date.now()}`;

        const songFile = await storageService.uploadFile({
            buffer: songBuffer,
            fileName: title,
            folder: "songs"
        });

        let posterUrl = "";

        if (tags?.image?.imageBuffer) {

            const posterFile = await storageService.uploadFile({
                buffer: tags.image.imageBuffer,
                fileName: `${title}-poster`,
                folder: "posters"
            });

            posterUrl = posterFile.url;
        }

        const song = await songModel.create({
            url: songFile.url,
            posterUrl,
            title,
            mood
        });

        return res.status(201).json({
            message: "Song uploaded successfully",
            song
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: error.message
        });
    }
}



async function getSong(req, res) {
   
    const {mood}= req.query;

    const songs = await songModel.find({ mood: mood?.toLowerCase() });
    
    res.status(200).json({
        message: "Song fetched successfully",
        songs
    });
}

module.exports = {
    uploadSong,
    getSong 
};
