/// <reference path="../pb_data/types.d.ts" />

// Extends the default "users" auth collection (PocketBase ships one
// out of the box on a fresh instance) with the fields
// app/scripts/services/auth.service.ts and app/lib/models/user.model.ts
// (IUser) expect: name, avatar.
//
// Built-in auth collection fields (id, email, emailVisibility, verified,
// created, updated, password/tokenKey handling) already exist on the
// default collection - only the custom fields below are added here.
migrate((app) => {
  let collection = app.findCollectionByNameOrId("users")

  collection.fields.add(new Field({
    type: "text",
    name: "name",
    required: true,
    max: 100,
  }))

  collection.fields.add(new Field({
    type: "file",
    name: "avatar",
    maxSelect: 1,
    maxSize: 5242880,
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
  }))

  app.save(collection)
}, (app) => {
  let collection = app.findCollectionByNameOrId("users")

  collection.fields.removeByName("name")
  collection.fields.removeByName("avatar")

  app.save(collection)
})
