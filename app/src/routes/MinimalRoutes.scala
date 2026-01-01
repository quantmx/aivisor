package routes

import io.getquill._
import controllers.Task
import controllers.History
import controllers.Project._

import io.circe.generic.auto._
import io.circe.syntax._
import io.circe.parser._

case class MinimalRoutes(ctx: MysqlJdbcContext[SnakeCase.type])(implicit cc: castor.Context,
                           log: cask.Logger) extends cask.Routes {

  @cask.get("/")
  def index() = {
    cask.Response(
      "<!doctype html>" + html.index(),
      headers = Seq("Content-type" -> "text/html", "Cache-Control" -> "no-cache")
    )
  }

  @cask.post("/signin")
  def signin(request: cask.Request) = {
    if(request.text != "username=test&password=test") {
      cask.Response("<!doctype html>" + html.index(), statusCode = 401, headers = Seq("Content-type" -> "text/html"))
    } else {
      cask.Response("", statusCode = 302, headers = Seq("Location" -> "/project"))
    }
  }

  @cask.get("/project")
  def projects(request: cask.Request) ={
    import ctx._
    cask.Response(
      "<!doctype html>" + html.projects(show(ctx)),
      headers = Seq("Content-type" -> "text/html", "Cache-Control" -> "no-cache")
    )
  }

  @cask.get("/project/:id")
  def project(request: cask.Request, id: Long) ={
    import ctx._
    cask.Response(
      "<!doctype html>" + html.project(by(id,ctx)),
      headers = Seq("Content-type" -> "text/html", "Cache-Control" -> "no-cache")
    )
  }

  @cask.get("/passwd")
  def passwd(request: cask.Request) ={
    cask.Response(
      "<!doctype html>" + html.passwd(),
      headers = Seq("Content-type" -> "text/html", "Cache-Control" -> "no-cache")
    )
  }

  @cask.get("/signout")
  def signout(request: cask.Request) ={
    cask.Response("<!doctype html>" + html.index(), headers = Seq("Content-type" -> "text/html"))
  }

  @cask.postJson("/update")
  def update(request: cask.Request, prompts: List[String], keywords: List[String], model: String, prefix: String, suffix: String, search: String, country: String, city: String, region: String) = {
    import ctx._
    var result = ""
    println("dasadsadasdsdddddddddddddddddddddddddddddddddddddddddd")
    for (prompt <- prompts) {
    println("dasadsadasdsdddddddddddddddddddddddddddddddddddddddddd1111111111111111111111111111111")
      result += Task.add(ctx, 1, model, prefix, prompt, suffix, search, country, city, region).toString + ","

    println("dasadsadasdsdddddddddddddddddddddddddddddddddddddddddd2222222222222222222")
      println(result)
    }
    println(result)
    if (result.length() > 0)
      result = result.dropRight(1)

    println("dasadsadasdsdddddddddddddddddddddddddddddddddddddddddd33333333333333333333")
    s"""{"result": [${result}]}"""
  }

  @cask.postJson("/answer")
  def answer(request: cask.Request, result: Seq[Long]) = {
    import ctx._
    val history = History.by(result, ctx)
    val answer = history.map(h => (h.prompt, h.date, h.answer))
    answer.asJson.toString
  }

  @cask.get("/stop")
  def stop(request: cask.Request) = {
    import ctx._
    val stophtml = html.projects(show(ctx))

    new Thread(() => {
      Thread.sleep(3000)
      sys.exit(0)
    }).start()

    cask.Response(
      "<!doctype html>" + stophtml, 
      headers = Seq("Content-type" -> "text/html", "Cache-Control" -> "no-cache")
    )
  }

  @cask.decorators.compress
  @cask.staticResources("/assets")
  def staticResourceRoutes() = "assets"

  @cask.staticFiles("/favicon.ico", headers = Seq("Content-type" -> "image/x-icon"))
  def staticFileStatusDelete() = "app/resources/assets/images/favicon.ico"
    
  initialize()
}

