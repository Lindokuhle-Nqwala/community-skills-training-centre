// controllers/homeController.js
// Handles requests for the home page

const homeController = {

    index: (req, res) => {
        res.render("index", { title: "Home" });
    }

};

module.exports = homeController;