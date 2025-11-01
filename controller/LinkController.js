import express from "express"
import LinkModel from "../models/LinkSchema.js"


export const createLink = async (req, res) => {
    console.log("req user", req.user)
    try{
        const request = req.body
        const userid = req.user._id || req.user.id;

        const response = await LinkModel.create({
            Link : request.Link,
            Icon : request.Icon,
            Url : request.Url,
            User : userid,
        })

        res.status(201).json({
            message : "data Link berhasil di buat",
            data : response
        })

    }catch (error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const ListLink = async (req, res) => {
    try{
        const data = await LinkModel.find({})

        res.status(201).json({
            message : "list LInk",
            data : data
        })

    }catch(error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const ListLinkId = async (req, res) => {
    try{
        const id = req.params.id
        const request = req.body
        if (!id) {
            return res.status(500).json({
                message: "id tidak ditemukan",
                data: null
            })
        }
        const data = await LinkModel.findById(id)

        res.status(201).json({
            message : "list Link",
            data : data
        })

    }catch(error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const UpdateLink = async (req, res) => {
    try{
        const id = req.params?.id
        const request = req.body
        const userid = req.user._id || req.user.id;
        if (!id) {
            return res.status(500).json({
                message: "id tidak ditemukan",
                data: null
            })
        }

        const response = await LinkModel.findByIdAndUpdate(id, {
            Link : request.Link,
            Icon : request.Icon,
            Url : request.Url,
            User : userid
        })

        if (response) {
            return res.status(201).json({
            message : "data Link berhasil diupdate",
            data : null
            })
        }
    }catch (error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const DeleteLink = async (req, res) => {
    try{
        const id = req.params.id
        if (!id) {
            return res.status(500).json({
                message: "id tidak ditemukan",
                data: null
            })
        }

        const response = await LinkModel.findByIdAndDelete(id)

        if (response) {
            return res.status(201).json({
            message : "data LInk berhasil dihapus",
            data : null
            })
        }

    }catch (error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}