// Helper to build MongoDB query from req.query: search, filters, sort, pagination
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  search() {
    if (this.queryString.search) {
      this.query = this.query.find({ $text: { $search: this.queryString.search } });
    }
    return this;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excluded = ['search', 'sort', 'page', 'limit', 'fields'];
    excluded.forEach((el) => delete queryObj[el]);

    if (queryObj.category) queryObj.category = queryObj.category;
    if (queryObj.minPrice || queryObj.maxPrice) {
      queryObj.price = {};
      if (queryObj.minPrice) queryObj.price.$gte = Number(queryObj.minPrice);
      if (queryObj.maxPrice) queryObj.price.$lte = Number(queryObj.maxPrice);
      delete queryObj.minPrice;
      delete queryObj.maxPrice;
    }
    if (queryObj.size) queryObj.sizes = queryObj.size;
    if (queryObj.color) queryObj.colors = queryObj.color;
    delete queryObj.size;
    delete queryObj.color;

    this.query = this.query.find(queryObj);
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortMap = {
        priceAsc: 'price',
        priceDesc: '-price',
        newest: '-createdAt',
        rating: '-rating',
        popular: '-numReviews',
      };
      const sortBy = sortMap[this.queryString.sort] || this.queryString.sort;
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  paginate() {
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 12;
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

module.exports = APIFeatures;
