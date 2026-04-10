import Category from "../../models/categorySchema.js"
const availabeRooms = (req, res) => {
    try {
        res.render("admin/availableRooms")
    } catch (error) {

    }
}
const loadCategoryPage =async (req, res) => {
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


export default {
    availabeRooms,
    loadCategoryPage,
    addCategory

}