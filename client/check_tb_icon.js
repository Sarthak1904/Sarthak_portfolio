try {
    const icons = require('react-icons/tb');
    if (icons.TbBrandCSharp) {
        console.log("FOUND: TbBrandCSharp");
    } else {
        console.log("NOT FOUND: TbBrandCSharp");
    }
} catch (e) {
    console.log("ERROR: " + e.message);
}
