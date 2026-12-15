import Aluno from "../models/Aluno";
class HomeController {
  async index(req, res) {
    res.json("Index");
  }

  async health(req, res) {
    try {
      await Aluno.count();
      return res.json({ status: "ok" });
    } catch (e) {
      return res.status(500).json({ status: "erro" });
    }
  }
}

export default new HomeController();
