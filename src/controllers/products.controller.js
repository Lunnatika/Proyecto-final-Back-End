import * as productService from "../services/products.service.js"; // Importamos el servicio que creamos para manejar la lógica de productos

export const getAllProducts = async (req, res) => {
  try {
    // Llamamos al servicio que va a buscar los productos a Firebase
    const products = await productService.getAllProducts();

    // Devolvemos la lista real de productos
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener los productos desde la base de datos",
    });
  }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params; // Agarramos el ID que pusiste en la URL de Postman (ej: /products/123 -> id = 123)

        // Llamamos al servicio que va a buscar el producto específico a Firebase usando ese ID
        const product = await productService.getProductById(id);

        // Si el producto existe lo devuelve y da ok (200), sino avisa que no lo encontró (404)
        if (product) {
            res.status(200).json(product);
        } else {
           
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el producto" });// Si hay un error inesperado, respondemos con un error del servidor
    }
};

export const createProduct = async (req, res) => {
  try {
    const newProduct = req.body; // Acá llega lo que escribamos en Postman

    // crea el producto en Firebase 
    const savedProduct = await productService.createProduct(newProduct);

    // Si todo sale bien, respondemos con un mensaje de éxito o con un error si algo sale mal
    res.status(201).json({
      message: "Producto creado con éxito en Firebase",
      data: savedProduct,
    });
  } catch (error) {
    res.status(400).json({ message: "Error al crear el producto" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params; 
    await productService.deleteProduct(id);

  
    res.status(200).json({
      message: `Producto con id ${id} eliminado correctamente de Firebase`,
    });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el producto" });
  }
};

// Actualizar un producto existente
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Separamos el id (si es que viene en el body), para evitar que se intente actualizar el ID del producto, 
        // y guardamos todo el resto de los datos en 'cleanData'
        const { id: bodyId, ...cleanData } = req.body;
        
        // Le pasamos solo los datos limpios al servicio
        await productService.updateProduct(id, cleanData);
        
        res.status(200).json({
            message: `Producto con id ${id} actualizado con éxito`,
            updatedData: cleanData
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al actualizar el producto" });
    }
};