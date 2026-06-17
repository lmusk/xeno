FROM vunt/java-worker-wrapper-python

COPY ./worker ./worker

RUN pip install -r /app/worker/requirements.txt

# RUN python /app/worker/manage.py runscripts healthcheck

