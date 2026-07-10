const prisma = require("../prisma/prismaClient");
const generateShortCode = require("../utils/generateShortCode");

const shortenUrl = async (req, res) => {
    try {

        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                message: "URL is required"
            });
        }

        const shortCode = generateShortCode();

        const newUrl = await prisma.url.create({
            data: {
                originalUrl: url,
                shortCode: shortCode
            }
        });

        res.status(201).json(newUrl);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

const redirectUrl = async (req, res) => {

    try {

        const { shortCode } = req.params;

        const url = await prisma.url.findUnique({
            where: {
                shortCode
            }
        });

        if (!url) {
            return res.status(404).json({
                message: "URL not found"
            });
        }

        await prisma.url.update({
            where: {
                shortCode
            },
            data: {
                clicks: {
                    increment: 1
                }
            }
        });

        return res.redirect(url.originalUrl);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    shortenUrl,
    redirectUrl
};