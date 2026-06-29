import unittest

from backend.career_chatbot import build_prompt, filter_input, is_career_related


class CareerChatbotTests(unittest.TestCase):
    def test_filter_input_trims_and_collapses_whitespace(self):
        self.assertEqual(filter_input("  hello   world  "), "hello world")

    def test_is_career_related_detects_career_content(self):
        self.assertTrue(is_career_related("How can I improve my resume for a software engineering job?"))
        self.assertTrue(is_career_related("Can you help me prepare for a Python interview?"))

    def test_is_career_related_rejects_unrelated_content(self):
        self.assertFalse(is_career_related("Tell me a joke"))
        self.assertFalse(is_career_related("What is the capital of France?"))

    def test_build_prompt_includes_system_prompt_and_history(self):
        prompt = build_prompt("How do I prepare for interviews?", [("User", "Hello"), ("Bot", "Hi")])
        self.assertIn("You are CareerCraft AI Assistant.", prompt)
        self.assertIn("User: How do I prepare for interviews?", prompt)


if __name__ == "__main__":
    unittest.main()
