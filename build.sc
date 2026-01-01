import mill._, mill.scalalib._

import $ivy.`com.lihaoyi::mill-contrib-twirllib:`
import $ivy.`com.lihaoyi::mill-scalalib-worker:0.11.8`

object app extends ScalaModule with mill.twirllib.TwirlModule {
  def twirlVersion = "1.6.1"
  def scalaVersion = "2.13.16"
  override def twirlImports = super.twirlImports() ++ Seq("scala.util.chaining._")
  def ivyDeps = Agg(
    ivy"com.lihaoyi::cask:0.9.1",
    ivy"com.mysql:mysql-connector-j:8.0.32",
    ivy"io.getquill::quill-jdbc:4.7.3",
    ivy"com.lihaoyi::scalatags:0.9.1",
    ivy"com.typesafe.play::twirl-api:1.6.1",
    ivy"io.circe::circe-core:0.14.1",
    ivy"io.circe::circe-generic:0.14.1",
    ivy"io.circe::circe-parser:0.14.1",
    ivy"com.lihaoyi::requests:0.9.0",
    ivy"com.lihaoyi::ujson:4.4.1",
  )
  def generatedSources = T { Seq(compileTwirl().classes) }
  def scalacOptions = super.scalacOptions() ++ Seq("-Ymacro-annotations")
}
