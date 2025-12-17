from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

class TodoListView(APIView):

    def get(self, request):
        todos = []
        try:
            res =db.todos.find()
            for todo in res:
                todo['_id'] = str(todo['_id'])
                todos.append(todo)
            return Response(todos, status=status.HTTP_200_OK)
        except Exception as e:
            logging.error(f"Error getting todos {e}")
            return Response({"error": "Failed to get"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def post(self, request):
        try:
            data = request.data
            todo_text = data.get('todo')
            
            if not todo_text:
                return Response({"error": "missing text"}, status=status.HTTP_400_BAD_REQUEST)

            result = db.todos.insert_one({"todo": todo_text})
            new_todo = {
                "_id": str(result.inserted_id),
                "todo": todo_text
            }
            return Response(new_todo, status=status.HTTP_201_CREATED)
        except Exception as e:
            logging.error(f"Error creating {e}")
            return Response({"error": "Failed to create"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

