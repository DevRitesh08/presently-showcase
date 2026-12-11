import re
import unittest

from app import app


class ShowcaseRoutesTest(unittest.TestCase):
    def setUp(self) -> None:
        self.client = app.test_client()

    def test_health_endpoint(self) -> None:
        res = self.client.get("/health")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.get_json()["status"], "ok")

    def test_home_and_all_static_assets(self) -> None:
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        html = res.get_data(as_text=True)
        self.assertIn("Presently", html)
        self.assertIn("themeToggle", html)
        self.assertIn("https://devritesh08-presently-app-wmm3i8.streamlit.app/", html)

        assets = sorted(set(re.findall(r"/static/[^\s\"'<>]+", html)))
        self.assertGreaterEqual(len(assets), 14)
        for asset in assets:
            with self.client.get(asset) as asset_res:
                self.assertEqual(asset_res.status_code, 200, f"Missing asset: {asset}")


if __name__ == "__main__":
    unittest.main()
