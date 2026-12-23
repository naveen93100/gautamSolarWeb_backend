const { News } = require("../Models/News.Schema");
const { User } = require("../Models/admin.schema");
const { v4: uuidv4 } = require("uuid");
const Path = require("path");
const fs = require("fs");
const { promisify } = require("util");
const unlinkAsync = promisify(fs.unlink);
require("dotenv").config();

// const generateSitemap = async (req, res) => {
//   try {
//     // Static pages
//     const staticPages = [
//       { url: "/", lastmod: "2026-08-18", priority: 1.0 },
//       { url: "/blog/", lastmod: "2026-08-18", priority: 1.0 },

//       { url: "/aboutus/", lastmod: "2026-08-13", priority: 0.8 },
//       { url: "/topcon/", lastmod: "2026-08-13", priority: 0.9 },
//       { url: "/mono/", lastmod: "2026-08-13", priority: 0.9 },
//       { url: "/bess/", lastmod: "2026-08-13", priority: 0.9 },
//       { url: "/ongrid-inverter/", lastmod: "2026-08-13", priority: 0.9 },
//       { url: "/hybrid-inverter/", lastmod: "2026-08-13", priority: 0.9 },
//       { url: "/ci-inverter/", lastmod: "2026-12-17", priority: 0.9 },
//       { url: "/utility-scale-inverter/", lastmod: "2026-12-17", priority: 0.9 },

//       { url: "/ci-bess/", lastmod: "2026-12-17", priority: 0.9 },
//       { url: "/utility-bess/", lastmod: "2026-12-17", priority: 0.9 },
//       { url: "/residential-bess/", lastmod: "2026-12-17", priority: 0.9 },

//       { url: "/topcon-g12r/", lastmod: "2026-12-19", priority: 0.9 },
//       { url: "/topcon-g12/", lastmod: "2026-12-19", priority: 0.9 },
//       { url: "/topcon-m10/", lastmod: "2026-12-19", priority: 0.9 },
//       { url: "/mono-m10/", lastmod: "2026-12-19", priority: 0.9 },

//       { url: "/solarplants/", lastmod: "2026-08-13", priority: 0.8 },
//       { url: "/kusum/", lastmod: "2026-08-13", priority: 0.7 },
//       { url: "/solar-saving/", lastmod: "2026-08-18", priority: 0.7 },

//       { url: "/contactus/", lastmod: "2026-08-13", priority: 0.6 },
//       { url: "/quality/", lastmod: "2026-08-13", priority: 0.8 },
//       { url: "/media/", lastmod: "2026-08-13", priority: 0.6 },
//       { url: "/esg/", lastmod: "2026-08-13", priority: 0.7 },
//       { url: "/whitepaper/", lastmod: "2026-08-13", priority: 0.6 },
//       { url: "/csr/", lastmod: "2026-08-13", priority: 0.6 },

//       { url: "/terms/", lastmod: "2026-08-13", priority: 0.3 },
//       { url: "/policy/", lastmod: "2026-08-13", priority: 0.3 },
//     ];

//     // Dynamic blogs
//     const blogs = await News.find();

//     const blogLinks = blogs.map((blog) => ({
//       url: `/${createSlug(blog.Header)}/`,
//       lastmod: new Date(blog.CreatedOn)
//         .toISOString()
//         .split("T")[0],
//       priority: 0.64,
//     }));


//     // Blog pagination pages (page 1 is /blog/, already in staticPages)
//     const PER_PAGE = 6;
//     const totalPages = Math.ceil(blogs.length / PER_PAGE);

//     const latestBlogDate = blogLinks.map((b) => b.lastmod).sort().pop();

//     const paginationLinks = Array.from(
//       { length: Math.max(totalPages - 1, 0) },
//       (_, i) => ({
//         url: `/blog/page/${i + 2}/`,
//         lastmod: latestBlogDate,
//         priority: 0.5,
//       })
//     );

//     // Combine static pages + blogs
//     const sitemapLinks = [
//       ...staticPages,
//       ...blogLinks,
//       ...paginationLinks
//     ];

//     const { SitemapStream, streamToPromise } = require("sitemap");
//     const { Readable } = require("stream");

//     const stream = new SitemapStream({
//       hostname: "https://gautamsolar.com",
//     });

//     const xmlData = await streamToPromise(
//       Readable.from(sitemapLinks).pipe(stream)
//     );

//     res.set("Content-Type", "application/xml");
//     res.send(xmlData);

//   } catch (error) {
//     console.error("Error generating sitemap:", error);
//     res.status(500).send("Unable to generate sitemap");
//   }
// };



const generateSitemap = async (req, res) => {
  try {
    // Static pages
    const staticPages = [
      { url: "/", lastmod: "2026-08-18", priority: 1.0 },
      { url: "/blog/", lastmod: "2026-08-18", priority: 1.0 },

      { url: "/aboutus/", lastmod: "2026-08-13", priority: 0.8 },
      { url: "/topcon/", lastmod: "2026-08-13", priority: 0.9 },
      { url: "/mono/", lastmod: "2026-08-13", priority: 0.9 },
      { url: "/bess/", lastmod: "2026-08-13", priority: 0.9 },
      { url: "/ongrid-inverter/", lastmod: "2026-08-13", priority: 0.9 },
      { url: "/hybrid-inverter/", lastmod: "2026-08-13", priority: 0.9 },
      { url: "/ci-inverter/", lastmod: "2026-12-17", priority: 0.9 },
      { url: "/utility-scale-inverter/", lastmod: "2026-12-17", priority: 0.9 },

      { url: "/ci-bess/", lastmod: "2026-12-17", priority: 0.9 },
      { url: "/utility-bess/", lastmod: "2026-12-17", priority: 0.9 },
      { url: "/residential-bess/", lastmod: "2026-12-17", priority: 0.9 },

      { url: "/topcon-g12r/", lastmod: "2026-12-19", priority: 0.9 },
      { url: "/topcon-g12/", lastmod: "2026-12-19", priority: 0.9 },
      { url: "/topcon-m10/", lastmod: "2026-12-19", priority: 0.9 },
      { url: "/mono-m10/", lastmod: "2026-12-19", priority: 0.9 },

      { url: "/solarplants/", lastmod: "2026-08-13", priority: 0.8 },
      { url: "/kusum/", lastmod: "2026-08-13", priority: 0.7 },
      { url: "/solar-saving/", lastmod: "2026-08-18", priority: 0.7 },

      { url: "/contactus/", lastmod: "2026-08-13", priority: 0.6 },
      { url: "/quality/", lastmod: "2026-08-13", priority: 0.8 },
      { url: "/media/", lastmod: "2026-08-13", priority: 0.6 },
      { url: "/esg/", lastmod: "2026-08-13", priority: 0.7 },
      { url: "/whitepaper/", lastmod: "2026-08-13", priority: 0.6 },
      { url: "/csr/", lastmod: "2026-08-13", priority: 0.6 },

      { url: "/terms/", lastmod: "2026-08-13", priority: 0.3 },
      { url: "/policy/", lastmod: "2026-08-13", priority: 0.3 },
    ];

    const PER_PAGE = 6;

    // Get total blog count without loading all documents
    const totalBlogs = await News.countDocuments();

    const totalPages = Math.ceil(totalBlogs / PER_PAGE);

    // Fetch only fields required for blog sitemap URLs
    const blogs = await News.find()
      .select("Header CreatedOn")
      .sort({ CreatedOn: -1, _id: -1 })
      .lean();

    // Generate individual blog URLs
    const blogLinks = blogs.map((blog) => ({
      url: `/${createSlug(blog.Header)}/`,
      lastmod: new Date(blog.CreatedOn)
        .toISOString()
        .split("T")[0],
      priority: 0.64,
    }));

    // Generate pagination URLs dynamically
    const latestBlogDate = blogLinks.length
      ? blogLinks.map((blog) => blog.lastmod).sort().pop()
      : new Date().toISOString().split("T")[0];

    const paginationLinks = Array.from(
      { length: Math.max(totalPages - 1, 0) },
      (_, index) => ({
        url: `/blog/page/${index + 2}/`,
        lastmod: latestBlogDate,
        priority: 0.5,
      })
    );

    // Combine all URLs
    const sitemapLinks = [
      ...staticPages,
      ...blogLinks,
      ...paginationLinks,
    ];

    const { SitemapStream, streamToPromise } = require("sitemap");
    const { Readable } = require("stream");

    const stream = new SitemapStream({
      hostname: "https://gautamsolar.com",
    });

    const xmlData = await streamToPromise(
      Readable.from(sitemapLinks).pipe(stream)
    );

    res.set("Content-Type", "application/xml");
    res.send(xmlData);

  } catch (error) {
    console.error("Error generating sitemap:", error);
    res.status(500).send("Unable to generate sitemap");
  }
};


// Function to create URL slugs
const createSlug = (header) => {
  return header
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Remove consecutive hyphens
    .trim();
};


const create = async (req, res) => {
  try {
    const UUID = uuidv4();
    const { header, description, body, tags, metaTitle, metaDescription } =
      req.body;

    let { faq } = req.body

    if (!header)
      return res
        .status(401)
        .json({ success: false, message: "Header is required" });
    if (!description)
      return res
        .status(401)
        .json({ success: false, message: "Description is required" });

    if (!metaTitle)
      return res
        .status(401)
        .json({ success: false, message: "Meta title is required" });

    if (!metaDescription)
      return res
        .status(401)
        .json({ success: false, message: "Meta Description is required" });

    if (!faq.length === 0)
      return res
        .status(401)
        .json({ success: false, message: "FAQ is required" });

    if (typeof faq === "string") {
      try {
        faq = JSON.parse(faq);
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: "Invalid FAQ format"
        });
      }
    }

    /** Get the file buffer and the file format , because file is store in buffer data **/
    let fileBuffer = req.files?.buffer;

    let videoFileName;
    let imageFileName;
    if (req.files?.BlogImage) {
      /** Define the folder path **/
      const folderPath = Path.join("Blog_Images");
      /** Create the folder if it doesn't exist **/
      if (!fs.existsSync(folderPath)) {
        console.log(folderPath);
        fs.mkdirSync(folderPath, { recursive: true });
      }

      /** Define the file path, including the desired file name and format */
      imageFileName = `${req.files?.BlogImage[0]?.filename}`;

      const filePath = Path.join(folderPath, imageFileName);
      /** Save the file buffer to the specified file path */
      if (fileBuffer) {
        fs.writeFileSync(filePath, fileBuffer);
      }
    }

    // for checking we have video or not
    if (req.files?.BlogVideo) {
      // video folder
      const folderPath1 = Path.join("Blog_Video");
      /** Create the folder if it doesn't exist **/
      if (!fs.existsSync(folderPath1)) {
        console.log(folderPath1);
        fs.mkdirSync(folderPath1, { recursive: true });
      }
      /** Define the file path, including the desired file name and format */
      videoFileName = `${req.files?.BlogVideo[0]?.filename}`;
      const filePath1 = Path.join(folderPath1, videoFileName);

      /** Save the file buffer to the specified file path */
      if (fileBuffer) {
        fs.writeFileSync(filePath1, fileBuffer);
      }
    }

    const videofilePath = videoFileName
      ? `https://gautamsolar.us/admin/blogVideo/${videoFileName}`
      : // ? `https://gautamsolar.us/admin/blogVideo/${videoFileName}`
      null;

    const imagefilePath = imageFileName
      ? `https://gautamsolar.us/admin/blogImage/${imageFileName}`
      // ?  `http://localhost:1008/admin/blogImage/${imageFileName}`
      : null;

    /** Prepare data for insertion or update */
    const data = {
      UUID: UUID,
      ImageURL: imagefilePath,
      VideoUrl: videofilePath,
      Header: header,
      Description: description,
      Body: body,
      Tags: tags,
      MetaTitle: metaTitle,
      MetaDescription: metaDescription,
      Faq: faq
    };

    /** Check if document with UUID exists */
    const existingDocument = await News.findOne({ UUID });

    if (existingDocument) {
      await News.updateOne({ UUID }, { $set: data });

      return res.status(200).json({
        success: true,
        message: "Data inserted successfully!",
        data: {
          insertedData,
          ImageURL: data.ImageURL,
          VideoUrl: data.VideoUrl,
        },
      });
    } else {
      // Insert a new document
      let insertedData = await News.create(data);
      return res.status(200).json({
        success: true,
        message: "Data inserted successfully!",
        data: {
          insertedData,
          ImageURL: data.ImageURL,
          VideoUrl: data.VideoUrl,
        },
      });
    }
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(err.errors).map((err) => err.message),
      });
    }
    return res.status(401).json({
      success: false,
      message: "Something went wrong..",
      error: err,
    });
  }
};

// get blog Image
const GetBlogImage = async (req, res) => {
  const filename = req.params?.filename;
  /** Define the absolute path to the IPQC-Pdf-Folder directory */
  const pdfFolderPath = Path.resolve("Blog_Images");

  /** Construct the full file path to the requested file */
  const filePath = Path.join(pdfFolderPath, filename);

  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  } else {
    return res.status(404).send({
      success: false,
      message: "File not found",
    });
  }
};
//get blog Video
const GetBlogVideo = (req, res) => {
  const filename = req.params?.filename;
  const pdfFolderPath = Path.resolve("Blog_Video");
  const filePath = Path.join(pdfFolderPath, filename);

  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  } else {
    return res.status(404).send({
      success: false,
      message: "File not found",
    });
  }
};


// get news
// const getNews = async (req, res) => {
//   const { NoOfNews, Page, fields } = req.query;

//   try {
//     if (
//       !NoOfNews ||
//       !Page ||
//       isNaN(Number.parseInt(NoOfNews)) ||
//       isNaN(Number.parseInt(Page))
//     ) {
//       throw new Error("Please Provide page and noOfNews as integers");
//     }

//     const correctSize = Number.parseInt(NoOfNews);
//     const correctPage = Number.parseInt(Page);

//     const projection = fields
//       ? fields.split(",").join(" ")
//       : null;


//     const query = News.find()
//       .sort({ CreatedOn: -1 })
//       .skip((correctPage - 1) * correctSize)
//       .limit(correctSize);

//     if (projection) {
//       query.select(projection);
//     }

//     const data = await query;

//     // const data = await News.find()
//     //   .sort({ CreatedOn: -1 })
//     //   .skip((correctPage - 1) * correctSize)
//     //   .limit(correctSize);

//     if (!data) {
//       return res.status(500).json({
//         message: "Error while fetching from DB",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "News Fetched Successfuly",
//       data,
//     });

//     // if (total.length>0&&total[0]["totalPages"] < Number(Page)) {
//     //  return res.status(404).send({ msg: `there is no ${Page} Page` });
//     // } else {
//     //   let data = await News.aggregate([
//     //     { $sort: { CreatedOn: -1 } },
//     //     { $skip: (Number(Page) - 1) * Number(NoOfNews) },
//     //     { $limit: Number(NoOfNews) },
//     //   ]);
//     //  return res.send({ data});
//     // }
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error fetching news items from the database",
//       error: error.message,
//     });
//   }
// };


const getNews = async (req, res) => {
  const { NoOfNews, Page, fields } = req.query;

  try {
    const correctSize = Number(NoOfNews);
    const correctPage = Number(Page);

    // Validate pagination parameters
    if (
      !Number.isInteger(correctSize) ||
      !Number.isInteger(correctPage) ||
      correctSize <= 0 ||
      correctPage <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid positive integers for NoOfNews and Page",
      });
    }

    // Get total number of blogs
    const totalBlogs = await News.countDocuments();

    // Calculate total pages
    const totalPages = Math.ceil(totalBlogs / correctSize);

    // Reject pages that do not exist
    if (correctPage > totalPages) {
      return res.status(404).json({
        success: false,
        message: `Page ${correctPage} does not exist`,
        pagination: {
          currentPage: correctPage,
          pageSize: correctSize,
          totalBlogs,
          totalPages,
          hasNextPage: false,
          hasPreviousPage: correctPage > 1,
        },
      });
    }

    // Apply optional field projection
    const projection = fields
      ? fields.split(",").join(" ")
      : null;

    // Fetch paginated blogs
    const query = News.find()
      .sort({ CreatedOn: -1, _id: -1 })
      .skip((correctPage - 1) * correctSize)
      .limit(correctSize);

    if (projection) {
      query.select(projection);
    }

    const data = await query.exec();

    return res.status(200).json({
      success: true,
      message: "News Fetched Successfully",
      data,
      pagination: {
        currentPage: correctPage,
        pageSize: correctSize,
        totalBlogs,
        totalPages,
        hasNextPage: correctPage < totalPages,
        hasPreviousPage: correctPage > 1,
      },
    });

  } catch (error) {
    console.error("News fetching error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching news items from the database",
      error: error.message,
    });
  }
};


const getNewsById = async (req, res) => {
  try {

    let { uuid } = req.params;

    if (!uuid) return res.status(400).json({ success: false, message: "UUID not provided.." });;

    const data = await News.findOne({ UUID: uuid })

    if (!data) return res.status(404).json({ success: false, message: "Blog not found.." });

    return res.status(200).json({ success: true, data });


  } catch (er) {
    return res.status(500).json({ success: false, message: er?.message });
  }
}

/**************************************delete document by _id******************************************************** */
const deleteNews = async (req, res) => {
  const { _id, uuid } = req.query;

  try {
    /************************************** here also should delete S3 Object, also have to implement that function************************************************/

    // Find the document by its _id and delete it
    const find = await News.findOne({ UUID: uuid });
    let imageDir = find.ImageURL?.split("/blogImage/")[1];

    let videoDir = find.VideoUrl?.split("/blogVideo/")[1];

    const filePath = [
      imageDir && `Blog_Images/${imageDir}`,
      videoDir && `Blog_Video/${videoDir}`,
    ].filter(Boolean);

    Promise.all(filePath.map((file) => unlinkAsync(file)))
      .then(() => console.log("Deleted"))
      .catch((er) => console.log(er));

    const deletedDocument = await News.findOneAndDelete({ UUID: uuid });
    // console.log(deletedDocument)
    if (!deletedDocument) {
      return res.status(404).json({ message: "Document not found." });
    }

    return res
      .status(200)
      .json({ message: "Document deleted successfully.", deletedDocument });
  } catch (error) {
    console.error("Error deleting document:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const UpdateNews = async (req, res) => {
  const { uuid } = req.params;
  const { metaTitle, metaDescription, body, header, description, tags, } = req.body;

  let updates = {
    MetaTitle: metaTitle,
    MetaDescription: metaDescription,
    Body: body,
    Header: header,
    Description: description,
    Tags: tags
  };

  let videoFileName;
  let imageFileName;
  let videofilePath;
  let imagefilePath;

  try {
    // Fetch existing document
    const existingDocument = await News.findOne({ UUID: uuid });
    if (!existingDocument) {
      return res.status(404).json({ message: "Document not found." });
    }

    // Ensure req.files exists
    if (req.files && Object.keys(req.files).length > 0) {
      const fileBuffer = req.files?.buffer;

      if (req.files?.BlogImage) {
        /** define the folder path **/
        const folderPath = Path.join("Blog_Images");

        /** create the folder if it doesn't exist **/
        if (!fs.existsSync(folderPath)) {
          console.log(folderPath);
          fs.mkdirSync(folderPath, { recursive: true });
        }

        /** Define the file path, including the desired file name and format */
        imageFileName = `${req.files?.BlogImage[0]?.filename}`;
        const filePath = Path.join(folderPath, imageFileName);

        /** Save the file buffer to the specified file path */
        if (fileBuffer) {
          fs.writeFileSync(filePath, fileBuffer);
        }
        imagefilePath = imageFileName
          ? `https://gautamsolar.us/admin/blogImage/${imageFileName}`
          : //    `http://localhost:1008/admin/blogImage/${imageFileName}`
          null;
        updates.ImageURL = imagefilePath;
      }

      // for checking we have video or not
      if (req.files?.BlogVideo) {
        // video folder
        const folderPath1 = Path.join("Blog_Video");
        /** Create the folder if it doesn't exist **/
        if (!fs.existsSync(folderPath1)) {
          console.log(folderPath1);
          fs.mkdirSync(folderPath1, { recursive: true });
        }

        /** Define the file path, including the desired file name and format */
        videoFileName = `${req.files?.BlogVideo[0]?.filename}`;
        const filePath1 = Path.join(folderPath1, videoFileName);

        /** Save the file buffer to the specified file path */
        if (fileBuffer) {
          fs.writeFileSync(filePath1, fileBuffer);
        }
        videofilePath = videoFileName
          ? `https://gautamsolar.us/admin/blogVideo/${videoFileName}`
          : //   `http://localhost:1008/admin/blogVideo/${videoFileName}`
          null;
        updates.VideoUrl = videofilePath;
      }
    } else {
      // No files uploaded, keep existing URLs
      updates.ImageURL = existingDocument.ImageURL;
      updates.VideoUrl = existingDocument.VideoUrl;
    }

    // Update document in database
    const updatedDocument = await News.updateOne({ UUID: uuid }, updates);

    res
      .status(200)
      .json({ message: "News updated successfully", updatedDocument });

    await generateSitemap();
  } catch (error) {
    console.error("Error updating document:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getNewsByUUID = async (req, res) => {
  const { uuid } = req.body;

  try {
    // Find the document by its UUID
    const newsItem = await News.findOne({ UUID: uuid });

    // If no document is found, return a 404 error
    if (!newsItem) {
      return res.status(404).json({ message: "News item not found." });
    }

    // Send the found document as the response
    res
      .status(200)
      .json({ message: "News item fetched successfully", data: newsItem });
  } catch (error) {
    console.error("Error fetching news item:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  create,
  getNews,
  deleteNews,
  UpdateNews,
  GetBlogImage,
  getNewsByUUID,
  GetBlogVideo,
  generateSitemap,
  getNewsById
};
