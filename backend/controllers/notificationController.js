
// const mongoose = require("mongoose");
// const Notification = require("../models/Notification");

// // Fetch notifications for the logged-in user.
// const getMyNotifications = async (req, res) => {
//   try {
//     const notifications = await Notification.find({
//       user: req.user.userId,
//     }).sort({ createdAt: -1 });

//     const unreadCount = await Notification.countDocuments({
//       user: req.user.userId,
//       isRead: false,
//     });

//     return res.status(200).json({
//       message: "Notifications fetched successfully.",
//       notifications,
//       unreadCount,
//     });
//   } catch (error) {
//     console.error("Fetch notifications error:", error.message);

//     return res.status(500).json({
//       message: "Unable to fetch notifications.",
//     });
//   }
// };

// // Mark one notification as read.
// const markNotificationAsRead = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({
//         message: "Invalid notification ID.",
//       });
//     }

//     const notification = await Notification.findOneAndUpdate(
//       {
//         _id: id,
//         user: req.user.userId,
//       },
//       {
//         $set: { isRead: true },
//       },
//       {
//         new: true,
//         runValidators: true,
//       }
//     );

//     if (!notification) {
//       return res.status(404).json({
//         message: "Notification not found.",
//       });
//     }

//     return res.status(200).json({
//       message: "Notification marked as read.",
//       notification,
//     });
//   } catch (error) {
//     console.error("Mark notification as read error:", error.message);

//     return res.status(500).json({
//       message: "Unable to update notification.",
//     });
//   }
// };

// // Mark all notifications belonging to the logged-in user as read.
// const markAllNotificationsAsRead = async (req, res) => {
//   try {
//     await Notification.updateMany(
//       {
//         user: req.user.userId,
//         isRead: false,
//       },
//       {
//         $set: { isRead: true },
//       }
//     );

//     return res.status(200).json({
//       message: "All notifications marked as read.",
//     });
//   } catch (error) {
//     console.error("Mark all notifications as read error:", error.message);

//     return res.status(500).json({
//       message: "Unable to update notifications.",
//     });
//   }
// };

// module.exports = {
//   getMyNotifications,
//   markNotificationAsRead,
//   markAllNotificationsAsRead,
// };

const mongoose = require("mongoose");
const Notification = require("../models/Notification");

// Fetch notifications for the logged-in user.
const getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.user.userId,
    })
      .populate({
        path: "order",
        select: "orderId buyer deliveryAddress items orderStatus totalAmount",
      })
      .sort({ createdAt: -1 });

    const unreadCount = await Notification.countDocuments({
      user: req.user.userId,
      isRead: false,
    });

    return res.status(200).json({
      message: "Notifications fetched successfully.",
      notifications,
      unreadCount,
    });
  } catch (error) {
    console.error("Fetch notifications error:", error.message);

    return res.status(500).json({
      message: "Unable to fetch notifications.",
    });
  }
};

// Mark one notification as read.
const markNotificationAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid notification ID.",
      });
    }

    const notification = await Notification.findOneAndUpdate(
      {
        _id: id,
        user: req.user.userId,
      },
      {
        $set: { isRead: true },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found.",
      });
    }

    return res.status(200).json({
      message: "Notification marked as read.",
      notification,
    });
  } catch (error) {
    console.error("Mark notification as read error:", error.message);

    return res.status(500).json({
      message: "Unable to update notification.",
    });
  }
};

// Mark all notifications as read.
const markAllNotificationsAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        user: req.user.userId,
        isRead: false,
      },
      {
        $set: { isRead: true },
      }
    );

    return res.status(200).json({
      message: "All notifications marked as read.",
    });
  } catch (error) {
    console.error("Mark all notifications as read error:", error.message);

    return res.status(500).json({
      message: "Unable to update notifications.",
    });
  }
};

module.exports = {
  getMyNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
};
