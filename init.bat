call C:\Python310\python.exe -m venv venv
call venv\Scripts\activate.bat
set SSL_CERT_FILE=%cd%\.venv\Lib\site-packages\certifi\cacert.pem
call python -m pip install --upgrade pip --trusted-host pypi.tuna.tsinghua.edu.cn -i https://pypi.tuna.tsinghua.edu.cn/simple
call pip install -r requirements.txt --trusted-host pypi.tuna.tsinghua.edu.cn -i https://pypi.tuna.tsinghua.edu.cn/simple
REM use flask dbupdate for dropping existing database and rolling all new tabels
REM call flask dbcreate
npm install --save-dev babel-loader @babel/core @babel/preset-env
npm uninstall webpack-cli
npm install --save-dev webpack@4 webpack-cli@3.3.12
npm run dev
call flask run

