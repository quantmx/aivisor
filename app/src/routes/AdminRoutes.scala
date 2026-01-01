package routes

case class AdminRoutes()(implicit cc: castor.Context,
                         log: cask.Logger) extends cask.Routes {

  @cask.get("/admin")
  def adminHome() = {
    "Admin panel"
  }

  @cask.get("/admin/stats")
  def adminStats() = {
    ujson.Obj(
      "users" -> 42,
      "orders" -> 19
    )
  }

  @cask.post("/admin/reload")
  def reload(request: cask.Request) = {
    // Example: reload config, restart service etc.
    "Reload OK"
  }

  initialize()
}

