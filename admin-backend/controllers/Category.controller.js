import Category from "../models/Category.model.js";

// Controller function to add a new category
const addCategory = async (req, res) => {
  try {
    const { name, subcategories } = req.body;

    // Create an array to store subcategories
    const subcategoriesArray = subcategories.map((subcategory) => ({
      name: subcategory.name,
    }));

    // Create a new category with the subcategories array
    const newCategory = new Category({
      name,
      subcategories: subcategoriesArray,
    });

    // Assign the category ID to each subcategory
    subcategoriesArray.forEach((subcategory) => {
      subcategory.categoryId = newCategory._id;
    });

    const savedCategory = await newCategory.save();

    res.status(201).json(savedCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Controller function to fetch all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    const categoriesOptions = categories.map((category) => ({
      value: category._id,
      label: category.name,
    }));

    res.status(200).json(categoriesOptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Controller function to fetch subcategories from a specific category
const getSubcategories = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    const subcategories = category.subcategories;

    const subCategoriesOptions = subcategories.map((subcategory) => ({
      value: subcategory.name,
      label: subcategory.name,
    }));

    res.status(200).json(subCategoriesOptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { addCategory, getAllCategories, getSubcategories };
