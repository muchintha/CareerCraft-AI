import pathlib

import requests

BASE_URL = 'http://127.0.0.1:8000'
TEST_PDF_PATH = pathlib.Path('test_resume.pdf')

PDF_CONTENT = b"%PDF-1.3\n1 0 obj<<>>\nendobj\n2 0 obj<<>>\nendobj\n3 0 obj<<>>\nstream\nBT /F1 24 Tf 100 700 Td (Test Resume) Tj ET\nendstream\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000053 00000 n \n0000000100 00000 n \ntrailer<< /Root 1 0 R /Size 4>>\nstartxref\n180\n%%EOF"

try:
    TEST_PDF_PATH.write_bytes(PDF_CONTENT)

    health = requests.get(f'{BASE_URL}/api/health')
    print('health', health.status_code, health.json())

    recommendation = requests.post(f'{BASE_URL}/recommendation', json={'skills': ['python', 'react']})
    print('recommendation status', recommendation.status_code)
    print('recommendation payload', recommendation.json())

    with TEST_PDF_PATH.open('rb') as pdf_file:
        upload = requests.post(f'{BASE_URL}/upload', files={'file': ('test_resume.pdf', pdf_file, 'application/pdf')})
        print('upload status', upload.status_code)
        print('upload payload', upload.json())

        if upload.status_code == 200:
            filename = upload.json().get('filename')
            analyze = requests.post(f'{BASE_URL}/analyze', json={'filename': filename})
            print('analyze status', analyze.status_code)
            print('analyze payload keys', list(analyze.json().keys()) if analyze.status_code == 200 else analyze.text)

            chat = requests.post(f'{BASE_URL}/chat', json={'message': 'How can I improve my resume?'})
            print('chat status', chat.status_code)
            print('chat payload', chat.json())

except Exception as exc:
    print('ERROR', type(exc).__name__, exc)
finally:
    try:
        TEST_PDF_PATH.unlink()
    except FileNotFoundError:
        pass
