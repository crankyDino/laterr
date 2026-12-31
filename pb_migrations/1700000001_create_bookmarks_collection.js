/// <reference path="../pb_data/types.d.ts" />

// Creates the "bookmarks" collection used by
// app/scripts/services/bookmarks.service.ts and typed in
// app/lib/models/bookmark.model.ts (IBookmark).
//
// Notes on mapping fields -> IBookmark:
// - last_visited is an autodate field (set automatically on create/update)
//   so the extension never has to send it - matches
//   IBookmarkRequestPayload, which omits it.
// - tags_fk is a JSON array of strings for now (no dedicated "tags"
//   collection exists in the codebase yet - keeping this a plain field
//   instead of inventing a new relation target out of scope).
migrate((app) => {
  let users = app.findCollectionByNameOrId("users")

  let collection = new Collection({
    type: "base",
    name: "bookmarks",
    listRule: "user_id = @request.auth.id",
    viewRule: "user_id = @request.auth.id",
    createRule: "@request.auth.id != '' && user_id = @request.auth.id",
    updateRule: "user_id = @request.auth.id",
    deleteRule: "user_id = @request.auth.id",
    fields: [
      {
        type: "relation",
        name: "user_id",
        required: true,
        collectionId: users.id,
        cascadeDelete: true,
        maxSelect: 1,
      },
      {
        type: "text",
        name: "title",
        required: true,
        max: 500,
      },
      {
        type: "url",
        name: "url",
        required: true,
      },
      {
        type: "autodate",
        name: "last_visited",
        onCreate: true,
        onUpdate: true,
      },
      {
        type: "json",
        name: "tags_fk",
        maxSize: 2000,
      },
      {
        type: "bool",
        name: "active",
      },
    ],
    indexes: [
      "CREATE INDEX idx_bookmarks_user_id ON bookmarks (user_id)",
      "CREATE INDEX idx_bookmarks_active ON bookmarks (active)",
    ],
  })

  app.save(collection)
}, (app) => {
  let collection = app.findCollectionByNameOrId("bookmarks")
  app.delete(collection)
})
