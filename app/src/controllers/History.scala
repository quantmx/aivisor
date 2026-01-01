package controllers

import io.getquill._
import model.history

object History {
  def by(ids: Seq[Long], ctx: MysqlJdbcContext[SnakeCase.type]) = {
    import ctx._
    run(query[history].filter(h => liftQuery(ids).contains(h.id)))
  }
}
