// MapReduce for average rating per movie
var mapFunction = function() {
  emit(this.movie_id, { sum: this.rating, count: 1 });
};

var reduceFunction = function(key, values) {
  var result = { sum: 0, count: 0 };
  values.forEach(function(value) {
    result.sum += value.sum;
    result.count += value.count;
  });
  return result;
};

var finalizeFunction = function(key, reducedValue) {
  return reducedValue.sum / reducedValue.count;
};

db.ratings.mapReduce(
  mapFunction,
  reduceFunction,
  {
    out: "average_movie_ratings",
    finalize: finalizeFunction
  }
);

// MapReduce for rating count per user
var mapUserFunction = function() {
  emit(this.user_id, 1);
};

var reduceUserFunction = function(key, values) {
  return Array.sum(values);
};

db.ratings.mapReduce(
  mapUserFunction,
  reduceUserFunction,
  { out: "user_rating_counts" }
);

db.user_rating_counts.find().sort({ value: -1 }).limit(10);
