package controllers

import requests._
import io.getquill._
import ujson._
import model.history

object Task{
  def add(ctx: MysqlJdbcContext[SnakeCase.type], project_id: Long, model: String, prefix: String,  prompt: String, suffix: String, search: String, country: String, city: String, region: String) = {

    //val jsonString = s"""{"model": "gpt-5.1","input": "Подскажи пожалуйста лучшие фирмы которые предоставляют SEO услуги в Красноясрке, максимум 20 лучших в виде ссылки на сайт без дополнительных объяснений и названий.","tools": [{"type": "web_search_preview_2025_03_11"}]}"""
    val jsonString = s"""{"model": "${model}","input": "${prefix} ${prompt} ${suffix}","tools": [{"type": "${search}", "user_location": {"type": "approximate", "country": "${country}", "city": "${city}", "region": "${region}"}}]}"""
    val resp = requests.post(
      "http://n8n.myserver.com/v1/responses",
      data = jsonString.replaceAll("""\p{C}+""", ""),
      headers = Map("Content-Type" -> "application/json"),
      readTimeout = 50000,
      connectTimeout = 50000
    )
    println(resp.text)
    import ctx._
    val aaa=run(query[history].insertValue(lift(history(0, project_id, model, prefix, prompt, suffix, search, country, city, region, 1, "2025-11-29 12:00:00", resp.text))).returningGenerated(_.id))
    println("asdddddddddddddddddddddddddddddddddddddddaaawdqweqweqweqweqweqaaa")
    aaa
    //resp.text
    //ujson.read(resp)
  }
}

