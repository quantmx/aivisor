import play.twirl.api.Html

import io.getquill._
import routes._

object Main extends cask.Main {
  //val emojiRanges = Seq(0x1F300 to 0x1F321, 0x1F324  to 0x1F393, 0x1F39e to 0x1F3EF, 0x1f3f7  to 0x1F4FD, 0x1f4ff to 0x1f53C, 0x1F600 to 0x1F64F, 0x1F680 to 0x1F6c5)
  //val emojiString = emojiRanges.flatMap(_.map(cp => Character.toChars(cp).mkString)).mkString
  //println(emojiString)
  val ctx = new MysqlJdbcContext(SnakeCase, "aivisordb")

  override def allRoutes = Seq(
    MinimalRoutes(ctx),
    AdminRoutes()
  )
}
