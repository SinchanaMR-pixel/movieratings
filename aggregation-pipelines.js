// Aggregation pipeline for average rating per movie
db.ratings.aggregate([
  {
    $group: {
      _id: "$movie_id",
      totalRating: { $sum: "$rating" },
      count: { $sum: 1 }
    }
  },
  {
    $project: {
      averageRating: { $divide: ["$totalRating", "$count"] },
      totalRating: 1,
      count: 1
    }
  },
  {
    $sort: { averageRating: -1 }
  }
]);

// Aggregation pipeline for top users by rating count
db.ratings.aggregate([
  {
    $group: {
      _id: "$user_id",
      ratingCount: { $sum: 1 }
    }
  },
  {
    $sort: { ratingCount: -1 }
  },
  { $limit: 10 }
]);
