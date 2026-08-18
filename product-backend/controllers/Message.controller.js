import asyncHandler from "express-async-handler";
import Chat from "../models/Chat.model.js";
import Message from "../models/Message.model.js";

//@description     Get all Messages
//@route           GET /api/Message/:chatId
//@access          Protected
const allMessages = asyncHandler(async (req, res) => {
  try {
    var GetChat = await Chat.findById(req.params.chatId);

    const messages = await Message.find({ chat: req.params.chatId })
      .populate("sender", "name profile_picture email")
      .populate("chat")
      .sort({ updatedAt: 1 });

    var data = [];

    messages.forEach((item) => {
      console.log("messages item", item?.mediaUrl);
      data.push({
        _id: item?._id,
        mediaUrl: item?.mediaUrl,
        text: item?.content.trim(),
        createdAt: item.createdAt,
        sender_id: item?.sender?._id,
        price: item?.price,
        deliveryDetails: item?.deliveryDetails,
        offerAccepted: item?.offerAccepted,
        offerRejected: item?.offerRejected,
        orderSent: item?.orderSent,
        user: {
          _id: item?.sender?._id,
          name: item?.sender?.name,
          avatar: item?.sender?.profile_picture,
        },
      });
    });

    if (GetChat.isReadSentTo == req.user) {
      await Chat.findOneAndUpdate(
        {
          _id: req.params.chatId,
        },
        {
          isRead: true,
        },
        {
          new: true,
        }
      );
    }

    res.json({
      success: true,
      data: data,
    });
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

//@description     Create New Message
//@route           POST /api/Message/
//@access          Protected
const sendMessage = asyncHandler(async (req, res) => {
  const {
    content,
    chatId,
    mediaUrl,
    price,
    offerAccepted,
    deliveryDetails,
    orderSent,
    offerRejected,
  } = req.body;

  console.log("Invalid data passed into request", req.body);

  if (!chatId) {
    console.log("Invalid data passed into request");
    return res.sendStatus(400);
  }

  var newMessage = {
    sender: req.user,
    mediaUrl: mediaUrl,
    content: content,
    chat: chatId,
    price: price,
    deliveryDetails: deliveryDetails,
    offerAccepted: offerAccepted,
    orderSent: orderSent,
    offerRejected: offerRejected,
  };

  try {
    var message = await Message.create(newMessage);
    var GetChat = await Chat.findById(req.body.chatId);
    console.log("GetChat", GetChat);
    await Chat.findByIdAndUpdate(
      req.body.chatId,
      {
        latestMessage: message._id,
        isRead: false,
        offer: price ? price : GetChat?.price,
        offerAccepted: offerAccepted,
        offerRejected: offerRejected,
        isReadSentTo:
          GetChat?.users[0] != req.user ? GetChat?.users[0] : GetChat?.users[1],
      },
      { new: true }
    ).then(async (data) => {
      res.json({ success: true, data: message, offer: data?.offer });
    });
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

const sendOffer = asyncHandler(async (req, res) => {
  const {
    content,
    chatId,
    mediaUrl,
    price,
    offerAccepted,
    deliveryDetails,
    orderSent,
    offerRejected,
  } = req.body;
  console.log("tests", req.body);
  if (!chatId) {
    console.log("Invalid data passed into request");
    return res.sendStatus({ status: 400, success: false });
  }

  var newMessage = {
    sender: req.user,
    mediaUrl: mediaUrl,
    content: content,
    chat: chatId,
    price: price,
    deliveryDetails: deliveryDetails,
    offerAccepted: offerAccepted,
    orderSent: orderSent,
    offerRejected: offerRejected,
  };

  try {
    var message = await Message.create(newMessage);
    var GetChat = await Chat.findById(req.body.chatId);

    const updatedChat = await Chat.findByIdAndUpdate(
      req.body.chatId,
      {
        latestMessage: message._id,
        isRead: false,
        offer: price,
        isReadSentTo:
          GetChat?.users[0] != req.user ? GetChat?.users[0] : GetChat?.users[1],
      },
      { new: true }
    );

    res.json({ success: true, data: message, chat: updatedChat });
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

//@description     Update Message
//@route           PUT /api/Message/:messageId
//@access          Protected
const updateMessage = asyncHandler(async (req, res) => {
  try {
    const updatedMessage = await Message.findByIdAndUpdate(
      req.params.messageId,

      req.body,
      { new: true }
    );

    if (!updatedMessage) {
      res.status(404);
      throw new Error("Message not found");
    }

    // var GetChat = await Chat.findById(req.body.chatId);
    // console.log("GetChat", GetChat);
    await Chat.findByIdAndUpdate(
      req.body.chatId,
      {
        offerAccepted: req.body?.offerAccepted,
        offerRejected: req.body?.offerRejected,
      },
      { new: true }
    ).then(async (data) => {
      res.json({
        success: true,
        data: updatedMessage,
        offerAccepted: data?.offerAccepted,
        offerRejected: data?.offerRejected,
      });
    });

    // res.json({ success: true, data:  });
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

const markMessagesAsRead = asyncHandler(async (req, res) => {
  try {
    const chatId = req.params.chatId;

    // Update all messages in the chat, adding the current user's ID to the readBy array
    await Message.updateMany(
      { chat: chatId, readBy: { $ne: req.user._id } },
      { $push: { readBy: req.user._id } }
    );

    res.json({ success: true, message: "Messages marked as read" });
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

export {
  allMessages,
  sendMessage,
  sendOffer,
  updateMessage,
  markMessagesAsRead,
};
