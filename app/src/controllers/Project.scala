package controllers

import io.getquill._
import model.project

object Project {
  def show(ctx: MysqlJdbcContext[SnakeCase.type]) = {
    import ctx._
    run(query[project])
  }
  def by(id: Long, ctx: MysqlJdbcContext[SnakeCase.type]) = {
    import ctx._
    run(query[project].filter(project => project.id == lift(id)))
  }
}
