const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    // Define a single connection string variable
    env: {
      mongodb_connection_string: isDev
        ? "mongodb+srv://Mohannad:FynN7kIhCol8A4TJ@cluster0.qcaug9u.mongodb.net/MyBlog-dev?retryWrites=true&w=majority"
        : "mongodb+srv://Mohannad:FynN7kIhCol8A4TJ@cluster0.qcaug9u.mongodb.net/MyBlog?retryWrites=true&w=majority",
    }, // NOTE: For production, you should use environment variables set by your host (like Vercel) // not this next.config.js file for secrets!
  };
};
