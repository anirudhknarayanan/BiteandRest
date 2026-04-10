import Category from "../../models/categorySchema.js"
const availabeRooms = (req, res) => {
    try {
        res.render("admin/availableRooms")
    } catch (error) {

    }
}
const loadCategoryPage = async (req, res) => {
    try {
        const categories = await Category.find().lean();
        console.log(categories);


        res.render('admin/category', {
            categories
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading category page");
    }

}
const addCategory = async (req, res) => {
    try {
        const { name, description, offerPercentage } = req.body
        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }
        const newCategory = new Category({
            name,
            description,
            offerPercentage,
            mainImage: `/uploads/categories/${req.file.filename}`
        });

        await newCategory.save()
        res.json({ message: 'Category added successfully' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error adding category' });
    }
}
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params
        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        return res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });

    }
}

export default {
    availabeRooms,
    loadCategoryPage,
    addCategory,
    deleteCategory

}