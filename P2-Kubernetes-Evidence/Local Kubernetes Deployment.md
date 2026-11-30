# Project 2 – Local Kubernetes Deployment

## 1. Start Docker

```bash
sudo systemctl start docker
```
Purpose: Starts the Docker service.

## 2. Check Docker

```bash
docker info
```
Purpose: Checks whether Docker is running and accessible.

## 3. Check Kubernetes Cluster

```bash
kind get clusters
```
Purpose: Lists your local Kubernetes clusters. You should see `p2-local`.

## 4. Check Kubernetes Nodes

```bash
kubectl get nodes
```
Purpose: Checks whether your Kubernetes node is Ready.

## 5. Check Application Pod

```bash
kubectl get pods
```
Purpose: Checks whether your game is running. Expected status: `1/1 Running`.

## 6. Check Deployment

```bash
kubectl get deployments
```
Purpose: Checks your application Deployment.

## 7. Check Services

```bash
kubectl get services
```
Purpose: Checks the Kubernetes Service exposing your game.

## 8. Check All Kubernetes Resources

```bash
kubectl get all
```
Purpose: Displays Pods, Services, Deployments and ReplicaSets.

## 9. Start Port Forwarding

```bash
kubectl port-forward service/p2-game 8080:4182
```
Purpose: Connects your local laptop port 8080 to the application running inside Kubernetes on port 4182.

IMPORTANT: Keep this terminal open while accessing the game.

## 10. Open Your Game

Open this address in your browser:

http://localhost:8080

Purpose: Opens your game running inside Kubernetes.

## 11. Test Application Health

Open another terminal:

```bash
curl http://localhost:8080/healthz
```
Expected output:

```text
Healthy
```

Purpose: Checks whether the application is healthy.

## 12. Test Game API

```bash
curl -i http://localhost:8080/api/boards/reference
```
Purpose: Checks whether the game API works.

Expected:
- HTTP 200 OK
- X-Lab-Release: playable-02
- X-Lab-Environment: local

## 13. Check Application Logs

```bash
kubectl logs deployment/p2-game
```
Purpose: Displays application request logs and errors.

## 14. Restart Deployment If Needed

```bash
kubectl rollout restart deployment/p2-game
```

Then check:

```bash
kubectl get pods
```
Purpose: Restarts the application Pod through Kubernetes.

## 15. Reapply Deployment Configuration If Needed

First enter the deployment folder:

```bash
cd ~/Desktop/SENG-2026-main/w02-typescript-programming/projects/p2-k8s
```

Apply Deployment:

```bash
kubectl apply -f deployment.yaml
```

Apply Service:

```bash
kubectl apply -f service.yaml
```

Purpose: Creates or updates the Deployment and Service using your saved configuration files.

---

# Important Information

Your setup:
- Kubernetes cluster: `p2-local`
- Docker image: `p2-treasure:local`
- Deployment: `p2-game`
- Service: `p2-game`
- Application port: `4182`
- Browser port: `8080`
- Project directory: `projects/p2-k8s`

## When You Restart Your Laptop

Run these commands:

```bash
sudo systemctl start docker
kubectl get nodes
kubectl get pods
kubectl port-forward service/p2-game 8080:4182
```

Then open:

http://localhost:8080

## Important Warnings

- Closing the port-forward terminal stops browser access, but normally does not stop the Kubernetes application.
- Restarting your laptop stops the running containers; check that the Pod becomes Ready again.
- You do not need to rebuild your Docker image every time.
- Do not run `kind delete cluster` unless you intentionally want to delete your local cluster.
- Do not delete the Docker image if you want to reuse it.